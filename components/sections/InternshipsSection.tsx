import { internships } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "./CareerSection";

/** Planet 05 · Jupiter — internships, where the design career began. */
export function InternshipsSection() {
  return (
    <section id="internships" aria-labelledby="internships-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="internships-title"
          index="05"
          eyebrow="Jupiter · Internships"
          title="Where my design career started"
          description="Three remote design internships in 2025 that built my foundations — UI systems, onboarding flows and design-system basics."
          planets={["jupiter"]}
        />
        <Timeline items={internships} />
      </div>
    </section>
  );
}
