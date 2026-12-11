"use client";

import { useEffect, useRef, useState } from "react";
import { sceneState } from "@/lib/orbits";

/**
 * Easter egg: click the black hole five times in quick succession and it
 * swallows the universe.
 *
 * The page is broken into its pieces (every visible word, card, button and
 * image). Each piece is caught by the disk's rotation and spirals inward on a
 * Keplerian path, speeding up as it falls, flattening into the plane of the
 * accretion disk and stretching along its orbit (spaghettification). As it
 * nears the horizon it heats up, gold then white, and is gone. Letterbox bars
 * close in, the hole swells over the camera, and the screen ends in pitch black
 * before the universe rebuilds itself.
 */
const CLICKS_NEEDED = 5;
const CLICK_WINDOW = 2500; // ms between clicks
const COLLAPSE_MS = 7200;
const DARK_AT = 7000;
const RELOAD_MS = 12000;

type Phase = "idle" | "collapse" | "dark";

const BLOCKS =
  "dialog[open], [role='dialog'], header nav, #mobile-menu:not([hidden]), footer > div, main .hud, main .sf-btn, main .sf-chip, main img, main svg, main video, footer nav, footer ul, header nav > a, header nav .sf-btn, header nav button, header nav li, button.fixed, aside.fixed";
const TEXT = "footer p, footer a, main h1, main h2, main h3, main h4, main p, main li, main dt, main dd, main blockquote, main figcaption, main span, main a";
const SMALL = "main [aria-hidden='true'], main hr";

function inView(r: DOMRect) {
  return r.width > 0 && r.height > 0 && r.bottom > -40 && r.top < innerHeight + 40 && r.right > -40 && r.left < innerWidth + 40;
}

/** wrap every word in an inline-block span so each can fall on its own */
function splitWords(el: HTMLElement, out: HTMLElement[]) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const text = node.textContent ?? "";
    if (!text.trim()) continue;
    const frag = document.createDocumentFragment();
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
      } else {
        const s = document.createElement("span");
        s.textContent = part;
        s.style.display = "inline-block";
        s.style.whiteSpace = "pre";
        frag.appendChild(s);
        out.push(s);
      }
    }
    node.parentNode?.replaceChild(frag, node);
  }
}

function collectPieces() {
  const blocks: HTMLElement[] = [];
  document.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
    if (!inView(el.getBoundingClientRect())) return;
    if (blocks.some((b) => b.contains(el))) return;
    for (let i = blocks.length - 1; i >= 0; i--) if (el.contains(blocks[i])) blocks.splice(i, 1);
    blocks.push(el);
  });
  // small decorative bits (dots, lines, rings) fall too
  document.querySelectorAll<HTMLElement>(SMALL).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!inView(r)) return;
    if (blocks.some((b) => b.contains(el) || el.contains(b))) return;
    blocks.push(el);
  });
  const words: HTMLElement[] = [];
  document.querySelectorAll<HTMLElement>(TEXT).forEach((el) => {
    if (!inView(el.getBoundingClientRect())) return;
    if (blocks.some((b) => b.contains(el)) || el.closest("[data-sg-split]")) return;
    el.dataset.sgSplit = "1";
    splitWords(el, words);
  });
  return { blocks, words: words.filter((w) => inView(w.getBoundingClientRect())) };
}

/** a piece's fall: inward Keplerian spiral, collapsing into the disk plane */
function fall(el: HTMLElement, bx: number, by: number, horizon: number, maxR: number, isWord: boolean, center?: { x: number; y: number }) {
  const r = el.getBoundingClientRect();
  const cx = center ? center.x : r.left + r.width / 2;
  const cy = center ? center.y : r.top + r.height / 2;
  const r0 = Math.max(Math.hypot(cx - bx, cy - by), horizon * 1.2);
  const th0 = Math.atan2(cy - by, cx - bx);
  const rEnd = horizon * 0.35;
  const near = r0 / maxR;
  const frames: Keyframe[] = [];
  const N = 36;
  let prevX = cx;
  let prevY = cy;
  let angle = 0;
  let swallowed = false;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const p = Math.pow(t, 1.65);
    const rr = rEnd + (r0 - rEnd) * Math.pow(1 - p, 1.25);
    // angular speed grows as the orbit tightens (capped so nothing whips around)
    const th = th0 + Math.min(Math.pow(r0 / rr, 0.85) - 1, 9) * 0.55;
    const flat = 1 - 0.88 * (t * t * (3 - 2 * t)); // fold into the disk plane
    const x = bx + Math.cos(th) * rr;
    const y = by + Math.sin(th) * rr * flat;
    if (i > 0) {
      const a = Math.atan2(y - prevY, x - prevX) * (180 / Math.PI);
      angle = angle + (a - angle) * Math.min(1, t * 1.6);
    }
    prevX = x;
    prevY = y;
    // solid pieces shrink faster and stretch less than words
    const shrink = Math.max(0.04, Math.pow(rr / r0, isWord ? 0.55 : 0.95));
    const sx = shrink * (1 + (isWord ? 2.6 : 1.1) * p); // tidal stretch along the orbit
    const sy = shrink * Math.max(0.12, 1 - 0.85 * p);
    // Fade into the original shadow, then stay swallowed throughout the orbit.
    const distance = Math.hypot(x - bx, y - by);
    if (distance <= horizon * 0.8) swallowed = true;
    const opacity = swallowed ? 0 : Math.min(1, Math.max(0, (distance - horizon * 0.8) / (horizon * 0.45)));
    const heat = Math.min(1, Math.max(0, (t - 0.25) / 0.6));
    const frame: Keyframe = {
      offset: t,
      transform: `translate(${(x - cx).toFixed(1)}px, ${(y - cy).toFixed(1)}px) rotate(${(angle * Math.min(1, t * 2)).toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
      opacity,
    };
    if (isWord) {
      frame.color = heat < 0.5 ? `rgb(255 ${Math.round(255 - 60 * heat * 2)} ${Math.round(255 - 170 * heat * 2)})` : `rgb(255 ${Math.round(195 + 60 * (heat - 0.5) * 2)} ${Math.round(85 + 170 * (heat - 0.5) * 2)})`;
      frame.textShadow = `0 0 ${(2 + 14 * heat).toFixed(1)}px rgba(252, 163, 17, ${(0.9 * heat).toFixed(2)})`;
    } else {
      frame.filter = `brightness(${(1 + 1.4 * heat).toFixed(2)}) sepia(${(0.7 * heat).toFixed(2)}) saturate(${(1 + heat).toFixed(2)})`;
    }
    frames.push(frame);
  }
  const near2 = Math.min(1, near);
  const delay = 350 + near2 * 1500 + Math.random() * 450;
  const duration = 3800 + Math.random() * 1100 + (isWord ? 0 : 400);
  el.style.willChange = "transform, opacity";
  el.animate(frames, { duration, delay, easing: "linear", fill: "forwards" });
}

/** copy the inherited text styles a clone loses when it leaves its parent */
const INHERITED = ["color", "fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "textTransform", "textAlign", "whiteSpace"] as const;

/**
 * Shatter a solid box (button, card, chip, image) into tiles: each tile is a
 * clipped clone of the box placed exactly over it, so the box appears to break
 * apart and every fragment falls into the black hole on its own path.
 */
function shatter(el: HTMLElement, bx: number, by: number, horizon: number, maxR: number, fragmentBudget: number) {
  const r = el.getBoundingClientRect();
  const area = r.width * r.height;
  const cols = Math.max(2, Math.min(4, Math.round(r.width / 100)));
  const rows = Math.max(1, Math.min(3, Math.round(r.height / 100)));
  const n = area < 2500 || cols * rows > fragmentBudget ? 1 : cols * rows;
  const c = n === 1 ? 1 : cols;
  const rw = n === 1 ? 1 : rows;
  const cs = getComputedStyle(el);
  for (let i = 0; i < c; i++) {
    for (let j = 0; j < rw; j++) {
      const clone = el.cloneNode(true) as HTMLElement;
      clone.removeAttribute("id");
      clone.querySelectorAll("[id]").forEach((child) => { if (!(child instanceof SVGElement)) child.removeAttribute("id"); });
      clone.inert = true;
      clone.setAttribute("aria-hidden", "true");
      for (const k of INHERITED) clone.style[k] = cs[k];
      Object.assign(clone.style, {
        position: "fixed",
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        margin: "0",
        boxSizing: "border-box",
        transform: "none",
        transition: "none",
        animation: "none",
        pointerEvents: "none",
        zIndex: "250",
        clipPath: n === 1 ? (cs.clipPath !== "none" ? cs.clipPath : "none") : `inset(${(j / rw) * 100}% ${100 - ((i + 1) / c) * 100}% ${100 - ((j + 1) / rw) * 100}% ${(i / c) * 100}%)`,
      });
      document.body.appendChild(clone);
      const tx = r.left + ((i + 0.5) / c) * r.width;
      const ty = r.top + ((j + 0.5) / rw) * r.height;
      clone.style.transformOrigin = `${tx - r.left}px ${ty - r.top}px`;
      fall(clone, bx, by, horizon, maxR, false, { x: tx, y: ty });
    }
  }
  el.style.setProperty("visibility", "hidden", "important");
  if (el instanceof HTMLDialogElement && el.open) el.close();
}

export function Singularity() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(12);
  const [clickCount, setClickCount] = useState(0);
  const active = useRef(false);

  useEffect(() => {
    let clicks = 0;
    let last = 0;
    const timers: number[] = [];
    let raf = 0;

    const trigger = () => {
      if (active.current) return;
      active.current = true;
      window.getSelection()?.removeAllRanges();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof Element.prototype.animate !== "function";
      document.documentElement.style.overflow = "hidden";
      document.documentElement.setAttribute("data-singularity", "");
      setPhase("collapse");

      const swallow = () => {
        sceneState.singularityFocus = false;
        const screen = sceneState.bhScreen;
        const bh = screen.visible ? { ...screen } : { x: innerWidth / 2, y: innerHeight / 2, r: 48 };
        if (!reduced) {
          sceneState.collapse = Number.EPSILON;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / COLLAPSE_MS);
            sceneState.collapse = p * p * (0.3 + 0.7 * p);
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);

          const { blocks, words } = collectPieces();
          // Cover every visible element. Reduce tiles per element instead of
          // dropping buttons or text when the viewport contains lots of content.
          const all = [...blocks.map((el) => ({ el, word: false })), ...words.map((el) => ({ el, word: true }))];
          let maxR = 1;
          for (const { el } of all) {
            const r = el.getBoundingClientRect();
            maxR = Math.max(maxR, Math.hypot(r.left + r.width / 2 - bh.x, r.top + r.height / 2 - bh.y));
          }
          const horizon = Math.max(bh.r * 0.45, 24);
          const fragmentBudget = Math.max(1, Math.floor((innerWidth < 640 ? 60 : 120) / Math.max(1, blocks.length)));
          for (const { el, word } of all) {
            if (word) fall(el, bh.x, bh.y, horizon, maxR, true);
            else shatter(el, bh.x, bh.y, horizon, maxR, fragmentBudget);
          }
          document.querySelectorAll<HTMLElement>("main, footer, header.fixed").forEach((el) =>
            el.animate([{ opacity: 1 }, { opacity: 1, offset: 0.94 }, { opacity: 0 }], { duration: DARK_AT, easing: "ease-in", fill: "forwards" }),
          );
        }
        timers.push(window.setTimeout(() => setPhase("dark"), reduced ? 300 : DARK_AT));
        const start = performance.now();
        timers.push(window.setInterval(() => {
          setCount(Math.max(1, Math.ceil((RELOAD_MS - (performance.now() - start)) / 1000)));
        }, 250));
        timers.push(window.setTimeout(() => window.location.reload(), RELOAD_MS));
      };

      const hole = sceneState.bhScreen;
      if (reduced || (hole.visible && hole.x >= 0 && hole.x <= innerWidth && hole.y >= 0 && hole.y <= innerHeight)) {
        swallow();
      } else {
        // Bring the original 3D black hole into view without scrolling the page.
        sceneState.singularityFocus = true;
        const started = performance.now();
        const waitForHole = (now: number) => {
          const elapsed = now - started;
          if ((elapsed > 1600 && sceneState.bhScreen.visible) || elapsed > 4500) swallow();
          else raf = requestAnimationFrame(waitForHole);
        };
        raf = requestAnimationFrame(waitForHole);
      }
    };

    const recordClick = () => {
      if (active.current) return;
      const now = performance.now();
      clicks = now - last < CLICK_WINDOW ? clicks + 1 : 1;
      last = now;
      setClickCount(clicks);
      sceneState.bhPulse = Math.min(1.6, 0.5 + clicks * 0.2);
      if (clicks >= CLICKS_NEEDED) trigger();
    };

    const onDown = (e: PointerEvent) => {
      if (active.current || e.button !== 0) return;
      const target = e.target as Element | null;
      if (target?.closest("a, button, input, textarea, select, label, summary")) return;
      // Count background/black-hole clicks in any section, including open panels.
      // Form fields and normal action buttons retain their own interactions.
      recordClick();
    };

    window.addEventListener("portfolio:singularity", recordClick);
    window.addEventListener("pointerdown", onDown, true);
    return () => {
      window.removeEventListener("portfolio:singularity", recordClick);
      window.removeEventListener("pointerdown", onDown, true);
      cancelAnimationFrame(raf);
      sceneState.singularityFocus = false;
      timers.forEach((t) => {
        window.clearTimeout(t);
        window.clearInterval(t);
      });
    };
  }, []);

  if (phase === "idle") return (
    <button
      type="button"
      aria-label="Enter black hole — click five times"
      title="Click five times to pull everything into the black hole"
      onClick={() => window.dispatchEvent(new Event("portfolio:singularity"))}
      className="sf-chip fixed bottom-5 left-5 z-40 min-h-11 gap-2 px-3 py-2.5 text-[0.65rem] tracking-[0.12em] text-white hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
    >
      <span className="size-4 rounded-full border-2 border-orange shadow-[0_0_10px_#fca311]" aria-hidden />
      <span>BLACK HOLE {clickCount > 0 ? `· ${clickCount}/5` : ""}</span>
    </button>
  );

  return (
    <div className="pointer-events-auto fixed inset-0 z-[300] cursor-none" aria-live="polite">
      {/* anamorphic letterbox closing in */}
      <div className="sg-bar absolute inset-x-0 top-0 bg-black" />
      <div className="sg-bar absolute inset-x-0 bottom-0 bg-black" />
      {/* pitch black */}
      <div
        className="absolute inset-0 bg-black transition-opacity duration-[1800ms] ease-[cubic-bezier(0.45,0,0.15,1)]"
        style={{ opacity: phase === "dark" ? 1 : 0 }}
      />
      <div
        className="absolute inset-0 grid place-items-center text-center transition-[opacity,filter] delay-[1800ms] duration-[2200ms] ease-[cubic-bezier(0.45,0,0.15,1)]"
        style={{ opacity: phase === "dark" ? 1 : 0, filter: phase === "dark" ? "blur(0)" : "blur(10px)" }}
      >
        <div>
          <p className="font-display text-[0.65rem] tracking-[0.6em] text-mist/40">SINGULARITY</p>
          <p className="mt-6 font-display text-base tracking-[0.18em] text-mist/60">Nothing escapes. Not even this portfolio.</p>
          <p className="mt-10 font-display text-[0.65rem] tracking-[0.4em] text-mist/30">
            THE UNIVERSE REFORMS IN <span className="tabular-nums text-mist/60">{count}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
