import { skillCategories } from "@/data/skills";
import type { Proficiency } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mulberry32 } from "@/lib/random";

const proficiencyStyle: Record<Proficiency, string> = {
  "Daily driver": "size-4 bg-orange shadow-[0_0_14px_rgba(252,163,17,0.85)]",
  "Production experience": "size-3.5 bg-orange-soft",
  "Working knowledge": "size-3 bg-mist",
  "Currently learning": "size-2.5 border border-mist bg-transparent",
};

/** Star-map coordinates (percent): three staggered rows so neighbouring labels never collide. */
function layout(count: number, seed: number) {
  const rand = mulberry32(seed);
  const rows = [20, 50, 80];
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    return { x: 20 + t * 60 + (rand() - 0.5) * 6, y: rows[i % 3] + (rand() - 0.5) * 6 };
  });
}

/**
 * Technology universe: each category is a small constellation. Nodes are
 * real buttons — hover or keyboard-focus reveals description + honest proficiency label.
 * Pure server component; tooltips use CSS group-hover / group-focus-within.
 */
export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow="Earth · Skills"
          title="My technology universe"
          description="My craft, tools and domain, grouped into constellations. Hover or focus a star to see how I use it — no made-up percentages."
          planets={["earth"]}
        />

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist/70" aria-label="Proficiency legend" data-reveal>
          {(Object.keys(proficiencyStyle) as Proficiency[]).map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className={`inline-block rounded-full ${proficiencyStyle[p]}`} aria-hidden />
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, ci) => {
            const pts = layout(cat.skills.length, ci * 31 + 5);
            return (
              <article key={cat.id} className="hud p-5" data-reveal>
                <h3 className="font-display text-xs tracking-[0.24em] text-orange uppercase">{cat.name}</h3>
                <div className="relative mt-3 h-52">
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                    <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="rgba(229,229,229,0.18)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" strokeDasharray="2 4" />
                  </svg>
                  <ul>
                    {cat.skills.map((s, i) => {
                      const p = pts[i];
                      const tipId = `${cat.id}-${i}-tip`;
                      return (
                        <li key={s.name} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                          <button type="button" aria-describedby={tipId} className="flex flex-col items-center gap-1.5 rounded-lg p-1.5 outline-none">
                            <span className={`rounded-full transition group-hover:scale-125 group-focus-within:scale-125 ${proficiencyStyle[s.proficiency]}`} aria-hidden />
                            <span className={`whitespace-nowrap text-xs ${s.placeholder ? "text-mist/60 italic" : "text-white"}`}>{s.name}</span>
                          </button>
                          <span
                            id={tipId}
                            role="tooltip"
                            className={`hud hud-lite pointer-events-none absolute z-20 w-52 p-3 text-left opacity-0 transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100 ${p.y > 50 ? "bottom-full mb-1" : "top-full mt-1"} ${p.x > 60 ? "right-0" : p.x < 40 ? "left-0" : "left-1/2 -translate-x-1/2"}`}
                          >
                            <span className="block font-display text-[0.65rem] tracking-[0.2em] text-orange uppercase">{s.proficiency}</span>
                            <span className="mt-1 block text-xs leading-relaxed text-mist/85">{s.description}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
