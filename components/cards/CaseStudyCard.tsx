"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import type { Project } from "@/types";
import dynamic from "next/dynamic";

const ProjectGallery = dynamic(() => import("./ProjectGallery").then((m) => m.ProjectGallery), {
  loading: () => <div className="aspect-[16/10] rounded-md border border-mist/10 bg-navy/30" role="status" aria-label="Loading project preview" />,
});
const CaseStudyStory = dynamic(() => import("./CaseStudyStory").then((m) => m.CaseStudyStory));

/**
 * Card + detailed presentation in a native <dialog> (focus trapping, Esc to close,
 * and detailed galleries mount only when opened to avoid startup media downloads).
 */
export function CaseStudyCard({ project, index, mockup }: { project: Project; index: number; mockup: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const titleId = `${project.id}-title`;

  return (
    <article className="group relative h-full" data-reveal>
      <button
        type="button"
        onClick={() => { setIsOpen(true); dialogRef.current?.showModal(); }}
        className="hud flex h-full w-full flex-col overflow-hidden text-left transition duration-500 ease-orbit [transform-style:preserve-3d] hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-[0_30px_80px_-20px_rgba(252,163,17,0.25)]"
        aria-haspopup="dialog"
        aria-label={`Open case study: ${project.name}`}
      >
        <div className="p-3 pb-0 transition duration-700 ease-orbit group-hover:scale-[1.02]">{mockup}</div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between">
            <p className="eyebrow">{String(index + 1).padStart(2, "0")} · {project.category}</p>
            <ArrowUpRight className="size-5 text-mist/60 transition group-hover:rotate-45 group-hover:text-orange" aria-hidden />
          </div>
          <h3 className="mt-3 font-display text-xl sm:text-2xl text-white [text-wrap:balance]">{project.name}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mist/70">{project.overview}</p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Technologies">
            {project.technologies.slice(0, 4).map((t) => (
              <li key={t} className="sf-chip px-2.5 py-1 text-[0.7rem] text-mist/75">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto max-h-[92svh] w-[min(96vw,1180px)] fixed inset-0 h-fit overflow-y-auto hud hud-solid p-0 text-white backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-4 sm:p-8 lg:p-10">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="sf-chip absolute right-4 top-4 z-10 grid size-11 place-items-center text-mist/80 hover:text-orange"
            aria-label="Close case study"
          >
            <X className="size-5" />
          </button>
          <p className="eyebrow pr-12">Case study · {project.category}</p>
          <h3 id={titleId} className="mt-3 w-full pr-12 font-display [text-wrap:balance] text-[clamp(1.35rem,6vw,1.75rem)] font-medium sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-mist/75">{project.overview}</p>
          {isOpen && <ProjectVariants project={project} mockup={mockup} />}
        </div>
      </dialog>
    </article>
  );
}

function ProjectVariants({ project, mockup }: { project: Project; mockup: ReactNode }) {
  const [activeId, setActiveId] = useState(project.variants?.[0]?.id ?? project.id);
  const selected = project.variants?.find((variant) => variant.id === activeId) ?? project;
  const variants = project.variants;
  const panelId = project.id + "-project-panel";

  return (
    <>
      {variants?.length ? (
        <div role="tablist" aria-label="Choose banking project" className="mt-6 flex flex-wrap gap-2">
          {variants.map((variant, i) => (
            <button
              key={variant.id}
              id={project.id + "-tab-" + variant.id}
              type="button"
              role="tab"
              aria-selected={selected.id === variant.id}
              aria-controls={panelId}
              tabIndex={selected.id === variant.id ? 0 : -1}
              onClick={() => setActiveId(variant.id)}
              onKeyDown={(event) => {
                const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
                const next = event.key === "Home" ? 0 : event.key === "End" ? variants.length - 1 : offset ? (i + offset + variants.length) % variants.length : -1;
                if (next < 0) return;
                event.preventDefault();
                event.stopPropagation();
                setActiveId(variants[next].id);
                const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]");
                buttons?.[next]?.focus();
              }}
              className={"sf-chip px-5 py-3 font-display text-xs tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange " + (selected.id === variant.id ? "border-orange bg-orange/10 text-orange" : "text-mist/70 hover:text-white")}
            >
              {variant.tabLabel}
            </button>
          ))}
        </div>
      ) : null}
      <div
        id={variants?.length ? panelId : undefined}
        role={variants?.length ? "tabpanel" : undefined}
        aria-labelledby={variants?.length ? project.id + "-tab-" + selected.id : undefined}
        tabIndex={variants?.length ? 0 : undefined}
        className="outline-none"
      >
        {variants?.length ? <p className="mt-5 max-w-3xl text-base leading-relaxed text-mist/75">{selected.overview}</p> : null}
        <ProjectDetails key={selected.id} project={selected} mockup={mockup} />
      </div>
    </>
  );
}

function ProjectDetails({ project, mockup }: { project: Project; mockup: ReactNode }) {
  return (
    <>
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sf-btn sf-btn-primary sf-btn-sm mt-6"
            >
              {project.link.label}
              <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}

          <div className="mt-8">
            {project.screenshots?.length ? <ProjectGallery images={project.screenshots} title={project.name} /> : mockup}
          </div>

          {project.story && <CaseStudyStory project={project} />}
          {/* with story cards, the full text stays in the page for screen readers and search engines */}
          {(
            <dl className={project.story ? "sr-only" : "mt-10 grid gap-8 sm:grid-cols-2"}>
              <Detail term="My role">{project.role}</Detail>
              <Detail term="Technologies">
                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <li key={t} className="rounded-full bg-navy px-3 py-1 text-sm text-mist">{t}</li>
                  ))}
                </ul>
              </Detail>
              <Detail term="The problem">{project.problem}</Detail>
              <Detail term="The solution">{project.solution}</Detail>
              <Detail term="Key features">
                <List items={project.features} />
              </Detail>
              <Detail term="Outcomes">
                <List items={project.outcomes} />
              </Detail>
            </dl>
          )}

          {project.flows?.length ? (
            <section className="mt-10" aria-label="Key user flows">
              <p className="font-display text-xs tracking-[0.25em] text-orange uppercase">Key user flows</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.flows.map((f) => (
                  <div key={f.title} className="hud hud-lite p-5">
                    <p className="font-display text-sm tracking-[0.12em] text-white uppercase">{f.title}</p>
                    <ol className="mt-3 space-y-2">
                      {f.steps.map((step, i) => (
                        <li key={step} className="flex gap-3 text-sm leading-relaxed text-mist/80">
                          <span className="mt-0.5 font-display text-[0.7rem] text-orange">{String(i + 1).padStart(2, "0")}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
    </>
  );
}

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-display text-xs tracking-[0.25em] text-orange uppercase">{term}</dt>
      <dd className="mt-3 leading-relaxed text-mist/80">{children}</dd>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
          {i}
        </li>
      ))}
    </ul>
  );
}
