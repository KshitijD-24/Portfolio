"use client";

import { planets } from "@/data/planets";
import { universeStore, useUniverse } from "@/lib/universe-store";
import { cn } from "@/lib/cn";

/**
 * Accessible, non-3D way to visit every planet. Hover/focus is mirrored
 * into the 3D scene (planet glows) and vice versa.
 */
export function PlanetChapterNav() {
  const hovered = useUniverse((s) => s.hoveredPlanet);
  const selected = useUniverse((s) => s.selectedPlanet);

  return (
    <nav aria-label="Solar system chapters" className="pointer-events-auto">
      <ol className="flex snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:none] md:flex-wrap md:justify-center md:overflow-visible">
        {planets.map((p) => {
          const active = selected === p.id || hovered === p.id;
          const [c0, c1, c2] = p.colors;
          return (
            <li key={p.id} className="snap-start">
              <button
                type="button"
                onClick={() => universeStore.setState({ selectedPlanet: p.id, hoveredPlanet: null })}
                onMouseEnter={() => universeStore.setState({ hoveredPlanet: p.id })}
                onMouseLeave={() => universeStore.setState({ hoveredPlanet: null })}
                onFocus={() => universeStore.setState({ hoveredPlanet: p.id })}
                onBlur={() => universeStore.setState({ hoveredPlanet: null })}
                aria-pressed={selected === p.id}
                className={cn(
                  "sf-chip whitespace-nowrap py-2 pl-2 pr-4 text-left",
                  active ? "is-active text-white" : "text-mist/75 hover:text-white",
                )}
              >
                <span
                  className="size-5 shrink-0 rounded-full"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${c2}, ${c0} 50%, ${c1})` }}
                  aria-hidden
                />
                <span className="font-display text-[0.7rem] tracking-[0.14em] uppercase">
                  <span className="text-orange">{String(p.order).padStart(2, "0")}</span> {p.name}
                  <span className="sr-only"> — {p.chapter}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
