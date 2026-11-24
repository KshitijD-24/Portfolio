"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Content reveals for [data-reveal] elements.
 * Driven by IntersectionObserver + CSS transitions (run on the compositor),
 * so text still glides in smoothly even when the GPU is busy rendering the
 * universe. Content is fully visible without JS and for reduced-motion users.
 */
export function ScrollEffects() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("main [data-reveal], footer [data-reveal]"));
    // anything already on screen stays visible — no flash on load
    const vh = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("is-revealed");
    });
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(stagger, 4) * 70}ms`;
          stagger += 1;
          el.classList.add("is-revealed");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );
    items.forEach((el) => !el.classList.contains("is-revealed") && io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [reduced]);

  return null;
}
