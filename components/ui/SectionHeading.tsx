import type { PlanetId } from "@/types";
import { planetById } from "@/data/planets";
import { PlanetBadge } from "./PlanetBadge";

interface Props {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  planets?: PlanetId[];
  id?: string;
  align?: "left" | "center";
}

/** Consistent section header: number, eyebrow, h2 and the planet(s) this chapter belongs to. */
export function SectionHeading({ index, eyebrow, title, description, planets = [], id, align = "left" }: Props) {
  const center = align === "center";
  return (
    <header className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl lg:max-w-[min(48rem,52vw)]"} data-reveal>
      <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="font-display text-sm tabular-nums text-mist/60">{index}</span>
        <span className="h-px w-8 bg-orange/60" aria-hidden />
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <h2 id={id} className="mt-5 font-display text-4xl font-medium tracking-tight text-white text-balance sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-mist/75">{description}</p>}
      {planets.length > 0 && (
        <div className={`mt-6 flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}>
          {planets.map((p) => (
            <PlanetBadge key={p} planet={planetById[p]} />
          ))}
        </div>
      )}
    </header>
  );
}
