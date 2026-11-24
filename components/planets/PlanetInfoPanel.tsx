"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { planetById, planets } from "@/data/planets";
import { universeStore, useUniverse } from "@/lib/universe-store";
import { scrollToHash } from "@/lib/scroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buttonClass } from "@/components/ui/Button";

/** Information panel for the focused planet: chapter content, deep link, prev/next, back to system. */
export function PlanetInfoPanel() {
  const selected = useUniverse((s) => s.selectedPlanet);
  const reduced = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const planet = selected ? planetById[selected] : null;

  // lets CSS fade the solar-system heading out of the way while a planet is open
  useEffect(() => {
    document.documentElement.toggleAttribute("data-planet-open", !!selected);
  }, [selected]);

  useEffect(() => {
    if (!selected) {
      returnFocus.current?.focus?.({ preventScroll: true });
      returnFocus.current = null;
      return;
    }
    if (!returnFocus.current && document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
      returnFocus.current = document.activeElement;
    }
    const t = window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") universeStore.setState({ selectedPlanet: null });
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const go = (dir: 1 | -1) => {
    if (!planet) return;
    const next = planets[(planet.order - 1 + dir + planets.length) % planets.length];
    universeStore.setState({ selectedPlanet: next.id });
  };

  const close = () => universeStore.setState({ selectedPlanet: null });

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {planet && (
          <m.aside
            key="panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="planet-panel-title"
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.9, ease: [0.45, 0, 0.15, 1], delay: reduced ? 0 : 0.15 }}
            className="hud hud-solid pointer-events-auto fixed inset-x-3 bottom-3 z-40 max-h-[58svh] overflow-y-auto p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)] md:inset-x-auto md:bottom-auto md:right-6 md:top-24 md:max-h-[calc(100svh-15rem)] md:w-[420px] md:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={planet.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(6px)" }}
              transition={{ duration: 0.7, ease: [0.45, 0, 0.15, 1] }}
            >
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow">
                Planet {String(planet.order).padStart(2, "0")} · {planet.chapter}
              </p>
              <button type="button" onClick={close} className="sf-chip -m-1 p-2 text-mist/70" aria-label="Close planet panel">
                <X className="size-5" />
              </button>
            </div>
            <h3 id="planet-panel-title" ref={headingRef} tabIndex={-1} className="mt-3 font-display text-4xl font-medium text-white">
              {planet.name}
            </h3>
            <p className="mt-1 font-display text-lg text-orange-soft">{planet.content.heading}</p>
            <p className="mt-4 leading-relaxed text-mist/80">{planet.content.body}</p>
            {planet.content.highlights.length > 0 && (
              <ul className="mt-5 space-y-2.5">
                {planet.content.highlights.slice(0, 6).map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-mist/85">
                    <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  close();
                  scrollToHash(planet.href);
                }}
                className={buttonClass("primary", "sf-btn-sm")}
              >
                {planet.hrefLabel}
                <ArrowRight className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={close}
                className={buttonClass("ghost", "sf-btn-sm")}
              >
                <ArrowLeft className="size-4" aria-hidden />
                Back to solar system
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-mist/10 pt-4 text-sm text-mist/70">
              <button type="button" onClick={() => go(-1)} className="sf-chip px-3 py-1.5 text-mist/80" aria-label="Previous planet">
                <ChevronLeft className="size-4" aria-hidden /> {planets[(planet.order - 2 + planets.length) % planets.length].name}
              </button>
              <button type="button" onClick={() => go(1)} className="sf-chip px-3 py-1.5 text-mist/80" aria-label="Next planet">
                {planets[planet.order % planets.length].name} <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
            </m.div>
            </AnimatePresence>
          </m.aside>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
