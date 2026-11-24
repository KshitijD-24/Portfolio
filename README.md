# Explore My Universe — 3D Portfolio

An immersive, production-ready portfolio built with **Next.js 16 (App Router) · React 19 · TypeScript · Three.js · React Three Fiber · drei · @react-three/postprocessing · Motion · Tailwind CSS v4 · Lucide**.

> *Every planet tells a story.* The **whole page — hero to footer — is one continuous 3D flight.** A single camera, driven by scroll, travels from a gravitationally-lensed black hole through your solar system, visiting a photographic planet for every chapter, and pulls back to the full system in the footer. Every word of content is also normal, crawlable HTML.

---

## Quick start

```bash
npm install
cp .env.example .env.local      # set NEXT_PUBLIC_SITE_URL + contact settings
npm run dev                     # http://localhost:3000
npm run build && npm start      # production
```

Node 20+ is required.

## ✏️ Make it yours (5 minutes)

All content lives in `/data`. **Anything in `[square brackets]` is a placeholder** — search the folder for `[` to find every one.

| File | What to edit |
|---|---|
| `data/portfolio.ts` | Name, initials, email, socials, About copy, goals, hobbies, optional portrait (`image`) |
| `data/experience.ts` | Company names, dates, locations, internships |
| `data/projects.ts` | Case-study roles, tech, outcomes, optional real `screenshots` |
| `data/achievements.ts` | Certifications, awards, years, optional images |
| `data/skills.ts` | Confirm/remove skills marked `placeholder: true` |
| `data/planets.ts` | Planet ↔ chapter mapping, colours, sizes, orbits, galaxies |
| `public/resume.pdf` | Replace with your real resume (keep the file name) |

Nothing about employers, clients, dates, metrics, certifications or awards was invented — those are clearly marked placeholders.

## Contact form

`POST /api/contact` validates input (shared rules in `lib/validation.ts`), uses a honeypot and a per-instance rate limit, and sends through a server-only provider in `lib/email.ts`.

- **Resend** (default): set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (a verified domain).
- **Console** (dev): with no key in development, messages are logged instead of sent. In production an unconfigured provider returns a friendly 503.
- Keys are never exposed to the client (no `NEXT_PUBLIC_` prefix). To add another provider, extend `sendContactEmail`.

## The camera journey

| Section | Shot |
|---|---|
| Home | Wide shot of the black hole at the heart of your system (galaxies are hoverable/clickable) |
| Solar system | Overview of all nine orbits; click/tap planets to fly in |
| Achievements | Saturn & its rings |
| Case studies | Jupiter |
| Career → Internships | Earth (+ Moon) → Uranus |
| About → Philosophy → Goals → Beyond code | Mercury → Venus → Neptune → Pluto |
| Skills | Mars |
| Resume | Black hole, three-quarter view |
| Contact | Black-hole close-up — lensed accretion disk |
| Footer | Pull-back over the entire system |

Shots are defined in `lib/shots.ts` (`ANCHOR_DEFS` maps any element id to a shot). While a section is being read the shot holds; between sections the camera arcs to the next one. Change the order, swap planets, or tweak framing there.

## Realism — how it's done

- **Black hole** (`lib/shaders/blackhole.ts`): every pixel's ray is integrated through a Schwarzschild metric, so the disk is lensed into the classic halo, a photon ring forms from multiply-bent rays, and the sky distorts around the shadow. Relativistic Doppler beaming and gravitational redshift tint the disk.
- **Photographic planets** (`components/planets/Planet.tsx`): real albedo maps lit by the disk with soft scattering terminators; Earth has city lights on the night side, a cloud layer, ocean sun-glint and a limb-scattering atmosphere; Saturn's rings cast shadows on the planet and the planet shadows the rings.
- **Sky**: a domain-warped nebula (violet / indigo / magenta with warm ionised rims and dust lanes) is **baked once on the GPU** into a cubemap — one face per frame, so no stall — then costs nothing per frame. Stars are pin-sharp screen-space points with a realistic magnitude distribution. Nebula veils and micro-dust add depth and motion parallax.
- **Cinematic post-processing**: HDR pipeline with restrained bloom, ACES filmic tone mapping, subtle chromatic aberration, vignette and film grain.

## Architecture

```
app/            layout, page (sections + JSON-LD), sitemap, robots, OG/Twitter images, icon, api/contact
components/
  universe/     UniverseBackground (fixed full-page stage + fallback), UniverseCanvas (dynamic, ssr:false),
                UniverseScene (scene + post FX), CameraRig (scroll choreography), SkyBake, BlackHole,
                StarPoints, Atmospherics (veils, dust), StaticUniverse (no-WebGL fallback)
  planets/      Planet, PlanetSystem (orbits, traces), PlanetInfoPanel, PlanetChapterNav
  galaxies/     Galaxy, GalaxyInfoCard
  sections/ cards/ animations/ navigation/ loading/ layout/ ui/
data/  types/  hooks/
lib/            shots (camera choreography), orbits (shared clock/positions), shaders/, device tiers,
                universe-store, validation, email, scroll helpers
public/textures/hd · sd   WebP planet maps (2.4 MB HD set, 1.4 MB mobile set)
```

- Server components by default; the 3D canvas is code-split with `next/dynamic` and mounted after `load` + idle so it never competes with first paint.
- One fixed canvas renders behind all content (`z-0`); content scrolls above it (`z-10`). The hero and solar-system sections are pointer-transparent so the 3D scene receives hover/click there.
- Content reveals use IntersectionObserver + CSS transitions (compositor-driven), so text appears smoothly even when the GPU is busy.

## Responsiveness, fallbacks & accessibility

- Device tiers (`lib/device.ts`) choose HD/SD textures, black-hole ray-march steps, sky resolution, star/dust counts, sphere detail, MSAA and pixel ratio; `PerformanceMonitor` lowers DPR further if FPS drops.
- Mobile: portrait camera framing, larger touch hit-areas, swipeable chapter bar, bottom-sheet planet panel, `touch-action: pan-y` so the canvas never blocks scrolling.
- No WebGL / context lost / scene error → a hand-built CSS universe with clickable planets; all content remains.
- `prefers-reduced-motion`: no loader or reveals, frozen orbits and disk, and the camera cuts between section shots instead of flying.
- Skip link, visible focus rings, semantic landmarks and headings, ARIA on dialogs, nav, tooltips and form errors, accessible form validation.

## SEO

Metadata API (title, description, canonical, Open Graph, Twitter), generated OG/Twitter image, `robots.txt`, `sitemap.xml`, JSON-LD `Person` + `WebSite`, a single `h1`, ordered headings, and all portfolio text in the server HTML (including the full case-study dialogs and a hidden planet index). **Set `NEXT_PUBLIC_SITE_URL`** before deploying so canonical/OG URLs are correct.

## Image credits (required by CC BY 4.0 — keep the footer credit line)

- Jupiter, Saturn + rings, Uranus, Neptune — [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0
- Mars, Venus, Pluto — NASA 3D Resources (public domain); Mercury — NASA/JHUAPL/Carnegie (MESSENGER); Moon — NASA SVS
- Earth day / night / clouds — from the three.js examples repository (MIT)

## Verified in this build

- `next build` passes; `tsc --noEmit` is clean; no console errors.
- Every shot checked in a browser at 1280×720 and 390×844 (touch), plus the planet fly-in panel and the no-WebGL fallback; no horizontal overflow.
- Lighthouse (local, WebGL off): **Performance 92 · Accessibility 100 · Best Practices 100 · SEO 100**, CLS 0.001. The sandbox has no GPU, so frame-rate with the 3D scene on must be checked on a real device — on a typical laptop GPU expect smooth frames; the black-hole close-up (Contact) is the heaviest shot, and the device tiers reduce its cost on phones.

## Remaining work for you

- Replace placeholders in `/data` and `public/resume.pdf`.
- Configure the contact provider env vars on your host.
- Optional: add real screenshots (`projects[].screenshots`) and certificate images; add a portrait to `public/images`.
- For multi-instance hosting, swap the in-memory rate limiter for a shared store.
