import type { Planet } from "@/types";

/** Small chip linking a section back to its planet in the solar system. */
export function PlanetBadge({ planet }: { planet: Planet }) {
  const [a, b] = planet.colors;
  return (
    <a
      href="#solar-system"
      className="sf-chip group px-3 py-1.5 text-xs text-mist/80"
      aria-label={`Planet ${planet.order}, ${planet.name}: ${planet.chapter}. Return to the solar system`}
    >
      <span
        className="size-3 rounded-full ring-1 ring-white/10 transition group-hover:shadow-[0_0_10px_rgba(252,163,17,0.7)]"
        style={{ background: `radial-gradient(circle at 30% 30%, ${b === a ? "#fff" : planet.colors[2]}, ${a} 55%, ${b})` }}
        aria-hidden
      />
      <span className="font-display tracking-wide">
        Planet {String(planet.order).padStart(2, "0")} · {planet.name}
      </span>
    </a>
  );
}
