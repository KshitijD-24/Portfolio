import { ArrowUp } from "lucide-react";
import { profile, siteConfig } from "@/data/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Career", href: "#career" },
  { label: "Internships", href: "#internships" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer id="site-footer" className="relative z-10 px-6 pb-10 sm:px-10 lg:px-16">
      <div className="flex min-h-[70svh] items-center justify-center py-24 text-center">
        <div data-reveal>
          <p className="eyebrow">End of transmission</p>
          <p className="mx-auto mt-6 max-w-3xl font-display text-3xl font-light leading-tight text-white text-balance [text-shadow:0_4px_30px_rgba(0,0,0,0.8)] sm:text-5xl">
            Every planet tells a story. <span className="text-orange">Thanks for exploring mine.</span>
          </p>
        </div>
      </div>
      <div className="rounded-[2rem] border border-white/[0.07] bg-black/50 px-6 pt-12 pb-8 backdrop-blur-xl sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg tracking-[0.18em] text-white">{profile.name.toUpperCase()}</p>
            <p className="mt-2 text-sm text-mist/60">{profile.headline}</p>
            <p className="mt-4 text-sm italic text-mist/60">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-mist/65 transition hover:text-orange">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex gap-2">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-10 place-items-center rounded-full border border-mist/15 text-mist/75 transition hover:border-orange hover:text-orange"
                >
                  <SocialIcon icon={s.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-mist/10 pt-6 text-xs text-mist/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}.</p>
          <a href="#home" className="inline-flex items-center gap-2 font-display tracking-[0.2em] transition hover:text-orange">
            BACK TO TOP <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
      </div>
    </footer>
  );
}
