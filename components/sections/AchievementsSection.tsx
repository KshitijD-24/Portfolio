import Image from "next/image";
import { Award, BadgeCheck, ExternalLink, GraduationCap, Milestone, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import type { Achievement } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConstellationLines } from "@/components/animations/ConstellationLines";
import { cn } from "@/lib/cn";

const icons: Record<Achievement["category"], typeof Award> = {
  milestone: Milestone,
  professional: Trophy,
  certification: BadgeCheck,
  award: Award,
  learning: GraduationCap,
};

/** Two cards side by side, then a full-width card. */
const layout = ["", "", "sm:col-span-2"];

export function AchievementsSection() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="achievements-title"
          index="06"
          eyebrow="Saturn · Achievements"
          title="A constellation of milestones"
          description="Designathons and education — each one a star on the map."
          planets={["saturn"]}
        />

        <div className="relative mt-16">
          <ConstellationLines />
          <ol className="relative grid gap-8 sm:grid-cols-2">
            {achievements.map((a, i) => {
              const Icon = icons[a.category];
              return (
                <li key={a.id} data-star className={cn("relative flex flex-col", layout[i] ?? "")}>
                  <article data-reveal className="hud group mt-9 flex-1 p-6 transition duration-500 hover:-translate-y-1 hover:border-orange/40">
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-full bg-orange/10 text-orange">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-display text-xs tracking-[0.2em] text-mist/60">{a.year}</span>
                    </div>
                    {a.image && (
                      <Image
                        src={a.image.src}
                        alt={a.image.alt}
                        width={640}
                        height={360}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="mt-5 aspect-video w-full rounded-2xl object-cover"
                      />
                    )}
                    <h3 className="mt-5 font-display text-xl text-white">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist/70">{a.description}</p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <p className="font-display text-[0.65rem] tracking-[0.25em] text-orange/80 uppercase">{a.category}</p>
                      {a.link && (
                        <a href={a.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-mist/80 transition hover:text-orange">
                          {a.link.label}
                          <ExternalLink className="size-3.5" aria-hidden />
                          <span className="sr-only">for {a.title} (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
