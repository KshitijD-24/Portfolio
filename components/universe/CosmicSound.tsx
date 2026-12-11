"use client";

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CosmicAudio } from '@/lib/cosmic-audio';

const PREFERENCE = 'portfolio-cosmic-sound-muted';
const controls = 'a, button, summary, [role="button"], [role="tab"]';
const editing = 'input, textarea, select, [contenteditable="true"]';

export function CosmicSound() {
  const engine = useRef<CosmicAudio | null>(null);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (!(window.AudioContext || (window as Window & { webkitAudioContext?: unknown }).webkitAudioContext)) {
      setSupported(false);
      return;
    }
    const audio = new CosmicAudio(setReady);
    engine.current = audio;
    try {
      const saved = localStorage.getItem(PREFERENCE) === 'true';
      audio.setMuted(saved);
      setMuted(saved);
    } catch { /* Private browsers can disable storage. */ }

    let lastScrollInput = -Infinity;
    let lastScrollSound = -Infinity;
    const target = (event: Event) => event.target instanceof Element ? event.target : null;
    const play = (kind: Parameters<CosmicAudio['interact']>[0]) => {
      audio.interact(kind);
    };
    const click = (event: MouseEvent) => {
      const el = target(event);
      if (!event.isTrusted || el?.closest('[data-sound-toggle], ' + editing)) return;
      play(el?.closest('a[href^="#"]') ? 'travel' : 'click');
    };
    const scrollInput = (event: Event) => {
      if (!event.isTrusted || target(event)?.closest(editing)) return;
      lastScrollInput = performance.now();
      if (lastScrollInput - lastScrollSound < 100) return;
      lastScrollSound = lastScrollInput;
      play('scroll');
    };
    const key = (event: KeyboardEvent) => {
      if (!event.isTrusted || event.repeat || target(event)?.closest(editing)) return;
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) scrollInput(event);
      else if (event.key === 'Tab') play('hover');
    };
    const scroll = () => {
      // Ignore initial anchor positioning and scripted scrolling without user input.
      const now = performance.now();
      if (now - lastScrollInput < 1500 && now - lastScrollSound >= 100) {
        lastScrollSound = now;
        play('scroll');
      }
    };
    const hover = (event: PointerEvent) => {
      if (!event.isTrusted || event.pointerType === 'touch') return;
      const el = target(event)?.closest(controls);
      if (!el || el.hasAttribute('data-sound-toggle') || (event.relatedTarget instanceof Node && el.contains(event.relatedTarget))) return;
      // Hover cannot unlock browser autoplay: only enhance an already active session.
      if (navigator.userActivation?.hasBeenActive) play('hover');
    };
    const visibility = () => { if (document.hidden) audio.silence(); };
    const media = () => {
      audio.setMediaPlaying(Array.from(document.querySelectorAll<HTMLMediaElement>('video, audio'))
        .some((el) => !el.paused && !el.muted && el.volume > 0));
    };
    media();

    window.addEventListener('click', click);
    window.addEventListener('wheel', scrollInput, { passive: true });
    window.addEventListener('touchmove', scrollInput, { passive: true });
    window.addEventListener('keydown', key);
    window.addEventListener('scroll', scroll, { passive: true, capture: true });
    window.addEventListener('pointerover', hover);
    document.addEventListener('visibilitychange', visibility);
    for (const event of ['play', 'pause', 'ended', 'volumechange']) document.addEventListener(event, media, true);
    return () => {
      window.removeEventListener('click', click);
      window.removeEventListener('wheel', scrollInput);
      window.removeEventListener('touchmove', scrollInput);
      window.removeEventListener('keydown', key);
      window.removeEventListener('scroll', scroll, true);
      window.removeEventListener('pointerover', hover);
      document.removeEventListener('visibilitychange', visibility);
      for (const event of ['play', 'pause', 'ended', 'volumechange']) document.removeEventListener(event, media, true);
      audio.dispose();
      engine.current = null;
    };
  }, []);

  if (!supported) return null;
  return (
    <button
      type="button"
      data-sound-toggle
      aria-label={muted || !ready ? 'Enable cosmic sounds at 100% volume' : 'Mute cosmic sounds'}
      aria-pressed={!muted && ready}
      title={muted || !ready ? 'Enable cosmic sounds · 100%' : 'Cosmic sounds · 100% · plays on interaction'}
      onClick={() => {
        if (!muted && !ready) {
          engine.current?.interact('click');
          return;
        }
        const next = !muted;
        setMuted(next);
        engine.current?.setMuted(next);
        if (!next) engine.current?.interact('click');
        try { localStorage.setItem(PREFERENCE, String(next)); } catch {}
      }}
      className="sf-chip fixed bottom-20 left-5 z-40 min-h-11 gap-2 px-3 py-2.5 text-[0.65rem] tracking-[0.12em] text-white hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
    >
      {muted ? <VolumeX className="size-4 text-orange" aria-hidden /> : <Volume2 className="size-4 text-orange" aria-hidden />}
      <span>{muted ? 'SOUND OFF' : ready ? 'SOUND 100%' : 'SOUND READY'}</span>
    </button>
  );
}
