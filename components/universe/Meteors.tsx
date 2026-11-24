"use client";

import { useEffect, useRef } from "react";
import { sceneState } from "@/lib/orbits";

/**
 * Occasional meteors far behind the content: a thin, tapered streak with a
 * warm-white head that crosses part of the sky in 1–2 seconds, then nothing
 * for a while. Drawn on a lightweight 2D canvas that only animates while a
 * meteor is in flight, and never across the black hole.
 */
interface Meteor {
  x: number;
  y: number;
  dx: number;
  dy: number;
  len: number;
  life: number;
  dur: number;
  bright: number;
}

export function Meteors() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let raf = 0;
    let timer = 0;
    let meteor: Meteor | null = null;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(spawn, 3500 + Math.random() * 7000);
    };

    const spawn = () => {
      if (document.hidden || sceneState.collapse > 0) return schedule();
      const w = innerWidth;
      const h = innerHeight;
      const dir = Math.random() < 0.5 ? 1 : -1;
      const ang = (18 + Math.random() * 26) * (Math.PI / 180);
      const speed = (0.32 + Math.random() * 0.28) * Math.hypot(w, h); // px per second
      const m: Meteor = {
        x: dir > 0 ? Math.random() * w * 0.7 : w * 0.3 + Math.random() * w * 0.7,
        y: Math.random() * h * 0.55,
        dx: Math.cos(ang) * dir * speed,
        dy: Math.sin(ang) * speed,
        len: 90 + Math.random() * 170,
        life: 0,
        dur: 1 + Math.random(),
        bright: 0.45 + Math.random() * 0.35,
      };
      // keep clear of the black hole
      const bh = sceneState.bhScreen;
      if (bh.visible) {
        for (let s = 0; s <= 10; s++) {
          const px = m.x + m.dx * m.dur * (s / 10);
          const py = m.y + m.dy * m.dur * (s / 10);
          if (Math.hypot(px - bh.x, py - bh.y) < bh.r * 2.6) return schedule();
        }
      }
      meteor = m;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const m = meteor;
      if (!m) return;
      m.life += dt;
      m.x += m.dx * dt;
      m.y += m.dy * dt;
      const t = m.life / m.dur;
      if (t >= 1) {
        meteor = null;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        schedule();
        return;
      }
      // fade in quickly, burn, then fade out
      const a = m.bright * Math.min(1, t / 0.15) * Math.min(1, (1 - t) / 0.35);
      const v = Math.hypot(m.dx, m.dy);
      const tx = m.x - (m.dx / v) * m.len * Math.min(1, t * 3);
      const ty = m.y - (m.dy / v) * m.len * Math.min(1, t * 3);
      const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, `rgba(255, 244, 226, ${a})`);
      g.addColorStop(0.25, `rgba(255, 214, 160, ${a * 0.45})`);
      g.addColorStop(1, "rgba(255, 200, 140, 0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      // soft glowing head
      const hg = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 5);
      hg.addColorStop(0, `rgba(255, 248, 235, ${a})`);
      hg.addColorStop(1, "rgba(255, 220, 170, 0)");
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(m.x, m.y, 5, 0, Math.PI * 2);
      ctx.fill();
      raf = requestAnimationFrame(draw);
    };

    schedule();
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[1] h-full w-full" />;
}
