import { profile } from "@/data/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ContactForm } from "./ContactForm";

function Satellite() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-xs" aria-hidden>
      {/* transmission waves */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full border border-orange/50"
          style={{ animationDelay: `${i * 0.8}s` }}
        />
      ))}
      <svg viewBox="0 0 200 200" className="relative h-full w-full drop-shadow-[0_0_24px_rgba(252,163,17,0.25)]">
        <g transform="rotate(-24 100 100)">
          <rect x="18" y="86" width="52" height="28" rx="2" fill="#14213d" stroke="#e5e5e5" strokeOpacity="0.4" />
          <rect x="130" y="86" width="52" height="28" rx="2" fill="#14213d" stroke="#e5e5e5" strokeOpacity="0.4" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <line x1={31 + i * 13} y1="86" x2={31 + i * 13} y2="114" stroke="#e5e5e5" strokeOpacity="0.25" />
              <line x1={143 + i * 13} y1="86" x2={143 + i * 13} y2="114" stroke="#e5e5e5" strokeOpacity="0.25" />
            </g>
          ))}
          <line x1="70" y1="100" x2="84" y2="100" stroke="#e5e5e5" strokeOpacity="0.5" />
          <line x1="116" y1="100" x2="130" y2="100" stroke="#e5e5e5" strokeOpacity="0.5" />
          <rect x="84" y="82" width="32" height="36" rx="5" fill="#0b1326" stroke="#fca311" />
          <path d="M100 82 L100 62" stroke="#e5e5e5" strokeOpacity="0.6" />
          <path d="M86 62 Q100 44 114 62 Z" fill="#fca311" />
          <circle cx="100" cy="100" r="5" fill="#fca311" />
        </g>
      </svg>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pointer-events-auto relative scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div data-reveal className="[text-shadow:0_2px_24px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm tabular-nums text-mist/60">08</span>
            <span className="h-px w-8 bg-orange/60" aria-hidden />
            <p className="eyebrow">Neptune · Contact</p>
          </div>
          <h2 id="contact-title" className="mt-5 font-display text-4xl font-medium leading-tight text-white text-balance sm:text-5xl">
            LET&apos;S BUILD SOMETHING OUT OF THIS WORLD.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mist/70">
            Open to conversations about product design, UX for complex products, and new opportunities. Send a transmission and I&apos;ll reply.
          </p>
          <div className="mt-8 max-w-[16rem]">
            <Satellite />
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="sf-chip px-4 py-2.5 text-sm text-mist/85"
                >
                  <SocialIcon icon={s.icon} className="size-4" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
