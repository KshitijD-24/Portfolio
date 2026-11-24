import { profile } from "@/data/portfolio";
import { planets } from "@/data/planets";
import { PlanetChapterNav } from "@/components/planets/PlanetChapterNav";

/** Overlay for the personal solar system view. Chapter list is in the HTML for SEO & keyboard users. */
export function SolarSystemSection() {
  return (
    <section id="solar-system" aria-labelledby="system-title" className="relative flex min-h-svh flex-col justify-between pb-6 pt-28">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16 [text-shadow:0_2px_20px_rgba(0,0,0,0.8)]">
        <div data-system-heading className="pointer-events-auto max-w-sm transition-opacity duration-500">
          <p className="eyebrow">My world · {profile.name}</p>
          <h2 id="system-title" className="mt-4 font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
            Eight planets.
            <br />
            Eight chapters.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-mist/70">
            The sun at the centre is me. Hover or tap a planet to preview its chapter, click to fly in and open it.
          </p>
          {/* crawlable chapter index */}
          <ul className="sr-only">
            {planets.map((p) => (
              <li key={p.id}>
                <a href={p.href}>
                  Planet {p.order}, {p.name}: {p.chapter} — {p.shortDescription}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4">
        <PlanetChapterNav />
      </div>
    </section>
  );
}
