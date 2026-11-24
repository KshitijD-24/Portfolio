import { Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import type { Experience } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Career as an orbital journey: each role is a station on a vertical orbit line. */
export function CareerSection() {
  return (
    <section id="career" aria-labelledby="career-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="career-title"
          index="03"
          eyebrow="Earth · Career"
          title="An orbital journey through my career"
          description="Each station marks a role — what I owned, the technology I used and what I contributed."
          planets={["earth"]}
        />
        <Timeline items={experience} />

      </div>
    </section>
  );
}

export function Timeline({ items, compact = false }: { items: Experience[]; compact?: boolean }) {
  return (
    <ol className="relative mt-12 space-y-10 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-gradient-to-b before:from-orange/70 before:via-mist/20 before:to-transparent md:before:left-1/2">
      {items.map((job, i) => (
        <li key={job.id} className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0" data-reveal>
          {/* station / planet marker */}
          <span className="absolute left-0 top-1.5 grid size-8 place-items-center md:left-1/2 md:-translate-x-1/2" aria-hidden>
            <span className="absolute inset-0 rounded-full border border-orange/50" />
            <span className={`size-3 rounded-full ${i === 0 && !compact ? "bg-orange shadow-[0_0_14px_rgba(252,163,17,0.8)]" : "bg-mist/60"}`} />
          </span>

          <div className={i % 2 ? "md:order-2 md:text-left" : "md:text-right"}>
            <p className={`flex items-center gap-2 font-display text-sm tracking-[0.15em] text-orange ${i % 2 ? "md:justify-start" : "md:justify-end"}`}>
              <Calendar className="size-4" aria-hidden />
              <span>
                {job.start} — {job.end}
              </span>
            </p>
            <h3 className="mt-2 font-display text-2xl text-white">{job.title}</h3>
            <p className={`mt-1 flex items-center gap-2 text-mist/75 ${i % 2 ? "md:justify-start" : "md:justify-end"}`}>
              <Briefcase className="size-4 shrink-0" aria-hidden />
              {job.company}
            </p>
            <p className={`mt-1 flex items-center gap-2 text-sm text-mist/60 ${i % 2 ? "md:justify-start" : "md:justify-end"}`}>
              <MapPin className="size-4 shrink-0" aria-hidden />
              {job.location}
            </p>
            {job.link && (
              <a
                href={job.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-flex items-center gap-1.5 text-sm text-orange underline-offset-4 hover:underline`}
              >
                {job.link.label}
                <ExternalLink className="size-3.5" aria-hidden />
                <span className="sr-only">for {job.company} (opens in a new tab)</span>
              </a>
            )}
          </div>

          <div className={`hud mt-5 p-6 md:mt-0 ${i % 2 ? "md:order-1" : ""}`}>
            <p className="leading-relaxed text-mist/80">{job.summary}</p>
            {!compact && (
              <>
                <h4 className="mt-5 font-display text-xs tracking-[0.25em] text-mist/60 uppercase">Responsibilities</h4>
                <ul className="mt-3 space-y-2 text-sm text-mist/80">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rotate-45 bg-orange" aria-hidden />
                      {r}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h4 className="mt-5 font-display text-xs tracking-[0.25em] text-mist/60 uppercase">Major contributions</h4>
            <ul className="mt-3 space-y-2 text-sm text-mist/80">
              {job.contributions.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rotate-45 bg-orange" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {job.technologies.map((t) => (
                <li key={t} className="sf-chip px-2.5 py-1 text-xs text-mist/75">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
