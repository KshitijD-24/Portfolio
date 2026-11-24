import { Download, Eye } from "lucide-react";
import { profile } from "@/data/portfolio";
import { LinkButton } from "@/components/ui/Button";

export function ResumeSection() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16">
      <div className="hud hud-xl mx-auto max-w-5xl overflow-hidden px-6 py-20 text-center sm:px-16" data-reveal>
        {/* orbit rings */}
        <div className="pointer-events-none absolute left-1/2 top-full size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange/20" aria-hidden />
        <div className="pointer-events-none absolute left-1/2 top-full size-[34rem] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-mist/10 [animation-duration:60s]" aria-hidden>
          <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_16px_rgba(252,163,17,0.9)]" />
        </div>

        <p className="eyebrow relative">07 · Uranus · Resume</p>
        <h2 id="resume-title" className="relative mx-auto mt-5 max-w-2xl font-display text-3xl font-medium leading-tight text-white text-balance sm:text-5xl">
          MY PROFESSIONAL JOURNEY, IN ONE DOCUMENT.
        </h2>
        <p className="relative mx-auto mt-5 max-w-lg text-mist/70">
          Experience, projects and skills — everything in this universe, condensed into a single PDF.
        </p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          <LinkButton href={profile.resumePath} download="Kshitij_Dorage_Resume.pdf" className="shadow-[0_0_40px_rgba(252,163,17,0.35)]">
            <Download className="size-4" aria-hidden />
            Download resume
          </LinkButton>
          <LinkButton href={profile.resumePath} variant="ghost" target="_blank" rel="noopener noreferrer">
            <Eye className="size-4" aria-hidden />
            View resume
            <span className="sr-only">(opens in a new tab)</span>
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
