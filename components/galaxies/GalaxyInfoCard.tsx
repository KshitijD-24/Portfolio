"use client";

import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { galaxies } from "@/data/planets";
import { universeStore, useUniverse } from "@/lib/universe-store";
import { scrollToHash } from "@/lib/scroll";

/** Card shown after clicking a galaxy: short description + navigation to its portfolio section. */
export function GalaxyInfoCard() {
  const id = useUniverse((s) => s.selectedGalaxy);
  const galaxy = galaxies.find((g) => g.id === id);
  const close = () => universeStore.setState({ selectedGalaxy: null });

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {galaxy && (
          <m.div
            key={galaxy.id}
            role="dialog"
            aria-labelledby="galaxy-card-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass pointer-events-auto fixed bottom-24 left-1/2 z-40 w-[min(92vw,380px)] -translate-x-1/2 rounded-3xl p-6 md:bottom-10 md:left-auto md:right-8 md:translate-x-0"
          >
            <div className="flex items-start justify-between">
              <p className="eyebrow">Galaxy</p>
              <button type="button" onClick={close} className="-m-2 rounded-full p-2 text-mist/70 hover:text-white" aria-label="Close galaxy card">
                <X className="size-4" />
              </button>
            </div>
            <h3 id="galaxy-card-title" className="mt-2 font-display text-2xl text-white">
              {galaxy.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist/80">{galaxy.description}</p>
            <button
              type="button"
              autoFocus
              onClick={() => {
                close();
                scrollToHash(galaxy.href);
              }}
              className="sf-btn sf-btn-primary sf-btn-sm mt-5"
            >
              {galaxy.hrefLabel}
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
