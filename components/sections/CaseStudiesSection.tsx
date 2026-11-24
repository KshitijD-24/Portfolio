import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { ProjectMockup } from "@/components/cards/ProjectMockup";

export function CaseStudiesSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          id="projects-title"
          index="05"
          eyebrow="Jupiter · Projects"
          title="Selected work, designed for clarity"
          description="Products across industries — web dashboards, mobile apps and enterprise tools, each shaped around the people who use them. Open a card for the full story."
          planets={["jupiter"]}
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <div key={p.id} className={i === 0 ? "md:col-span-2 lg:col-span-2" : ""}>
              <CaseStudyCard project={p} index={i} mockup={<ProjectMockup kind={p.mockup} label={p.name} image={`/images/projects/${p.id}.svg`} />} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
