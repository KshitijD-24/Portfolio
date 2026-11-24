import { PortraitStage } from "./PortraitStage";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** About Me: portrait on the left, introduction and three short cards on the right. */
export const aboutCards = [
  {
    label: "My design philosophy",
    title: "Clarity over complexity.",
    text: "I believe every design should feel simple, purposeful and trustworthy. Good design solves real problems while making every interaction effortless.",
  },
  {
    label: "What motivates me",
    title: "Solving meaningful problems.",
    text: "Understanding people’s challenges, exploring ideas and turning them into useful digital experiences keeps me inspired.",
  },
  {
    label: "Beyond design",
    title: "Curious beyond the screen.",
    text: "Outside design, I enjoy travelling, gaming and exploring new ideas that keep my creativity growing.",
  },
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About Me"
          title="A designer who turns complexity into clarity."
          planets={["mercury"]}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          {/* left: personal identity */}
          <div data-reveal>
            {profile.image ? (
              <PortraitStage
                src={profile.image}
                alt={`${profile.name}, ${profile.role}`}
                width={538}
                height={1700}
                chips={[
                  { icon: "years", title: "2+ Years", text: "Combined design experience" },
                  { icon: "products", title: "Fintech", text: "Product design focus" },
                ]}
              />
            ) : (
              <div className="mx-auto grid aspect-square w-full max-w-xs place-items-center rounded-full border border-mist/10 bg-[radial-gradient(circle_at_35%_30%,#1e3260,#0b1326)] font-display text-6xl tracking-widest text-mist/80" aria-hidden>
                {profile.initials}
              </div>
            )}
          </div>

          {/* right: introduction and personal touch */}
          <div>
            <div data-reveal>
              <h3 className="font-display text-3xl text-white sm:text-4xl">Hello, I’m Kshitij.</h3>
              <p className="mt-5 text-lg leading-relaxed text-mist/85">
                I’m a UI/UX and Product Designer based in Mumbai, with 2+ years of combined professional and freelance experience. I
                specialize in designing fintech and enterprise experiences, transforming complex workflows into simple, intuitive and
                accessible digital products.
              </p>
              <p className="mt-4 leading-relaxed text-mist/70">
                I believe great design isn’t just about how things look — it’s about making technology easier, more meaningful and more
                human.
              </p>
            </div>

            <ol className="mt-10 space-y-4">
              {aboutCards.map((c, i) => (
                <li key={c.label} className="hud p-6" data-reveal>
                  <p className="font-display text-[0.7rem] tracking-[0.28em] text-orange uppercase">
                    {String(i + 1).padStart(2, "0")} — {c.label}
                  </p>
                  <h4 className="mt-3 font-display text-xl text-white">{c.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-mist/70">{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
