import Image from "next/image";
import { ArrowDown, Download, Orbit } from "lucide-react";
import { profile } from "@/data/portfolio";
import { LinkButton } from "@/components/ui/Button";

/** Server-rendered hero copy (real h1 for SEO/LCP) that floats over the 3D universe. */
export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-24 pt-[13svh] sm:pb-28 lg:block lg:pb-0 lg:pt-0 [text-shadow:0_2px_24px_rgba(0,0,0,0.65)]"
    >
      {profile.heroImage && (
        // mobile: stacked above the copy in its own space · desktop: standing on the right, in front of the universe
        <div className="pointer-events-none relative mx-auto mb-2 h-[34svh] w-[min(62vw,260px)] shrink-0 sm:h-[38svh] lg:absolute lg:bottom-0 lg:right-[max(3%,calc((100vw-80rem)/2+2.5rem))] lg:top-[11svh] lg:mb-0 lg:h-auto lg:w-[min(36vw,520px)]">
          {/* backlight so the dark suit separates from deep space */}
          <div className="absolute left-1/2 top-[8%] h-[70%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(229,229,229,0.12),rgba(229,229,229,0.04)_55%,transparent)] blur-2xl" />
          <div className="absolute left-1/2 top-[2%] h-[26%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(252,163,17,0.16),transparent)] blur-2xl" />
          <Image
            src={profile.heroImage}
            alt={`${profile.name}, ${profile.role}`}
            width={857}
            height={1800}
            priority
            sizes="(min-width: 1024px) 36vw, 62vw"
            className="relative h-full w-full object-contain object-top lg:object-bottom [filter:drop-shadow(0_0_1.5px_rgba(255,196,130,0.45))_drop-shadow(0_0_26px_rgba(255,255,255,0.1))] [mask-image:linear-gradient(to_bottom,black_55%,transparent_96%)]"
          />
        </div>
      )}
      {/* soft scrim: keeps the headline the first thing you read */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-black/75 via-black/45 to-transparent lg:block" aria-hidden />
      <div className="lg:flex lg:min-h-svh lg:items-center">
      <div data-hero-content className="pointer-events-auto relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-orange" />
              <span className="relative inline-flex size-2 rounded-full bg-orange" />
            </span>
            This is my universe
          </p>
          <h1 id="hero-title" className="hero-name mt-4 font-display text-[2.6rem] font-medium leading-[1.02] tracking-tight text-white text-balance sm:mt-6 sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-display text-[0.95rem] tracking-wide text-mist/85 sm:mt-6 sm:text-lg">
            {profile.roles.map((r, i) => (
              <span key={r}>
                {i > 0 && <span className="mx-2.5 text-orange" aria-hidden>|</span>}
                {r}
              </span>
            ))}
          </p>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-mist/65 sm:mt-5 sm:text-base">
            {profile.yearsOfExperience} years designing web and mobile products — fintech, banking, travel and more — in Mumbai. Every planet in this system tells one chapter of that story.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
            <LinkButton href="#solar-system">
              <Orbit className="size-4" aria-hidden />
              Explore my universe
            </LinkButton>
            <LinkButton href={profile.resumePath} variant="ghost" download="Kshitij_Dorage_Resume.pdf">
              <Download className="size-4" aria-hidden />
              Download resume
            </LinkButton>
          </div>
        </div>
      </div>
      </div>

      <a
        href="#solar-system"
        className="pointer-events-auto absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-display text-[0.65rem] tracking-[0.4em] text-mist/60 transition hover:text-orange sm:flex"
      >
        SCROLL TO EXPLORE
        <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-mist/30 pt-2" aria-hidden>
          <ArrowDown className="size-3 animate-bounce" />
        </span>
      </a>
    </section>
  );
}

/** Narrative beat between universe and solar system while the camera dives in. */
export function TransitionBeat() {
  return (
    <div className="flex h-[80svh] items-center justify-center px-6">
      <p data-reveal className="[text-shadow:0_2px_30px_rgba(0,0,0,0.9)] max-w-2xl text-center font-display text-2xl font-light leading-snug text-white text-balance sm:text-4xl">
        Among countless galaxies and solar systems, <span className="text-orange">one belongs to me.</span>
      </p>
    </div>
  );
}
