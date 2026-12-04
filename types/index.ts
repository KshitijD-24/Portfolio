/**
 * Shared content and scene types. All portfolio content lives in /data and
 * is typed against these interfaces, so components never hardcode copy.
 */

export type PlanetId =
  | "mercury"
  | "venus"
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune";

export type GalaxyId = "career" | "projects" | "skills" | "achievements" | "personal";

export type SectionId =
  | "home"
  | "solar-system"
  | "achievements"
  | "projects"
  | "career"
  | "about"
  | "skills"
  | "resume"
  | "contact";


export type Vec3 = [number, number, number];

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail" | "globe" | "twitter" | "behance";
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  headline: string;
  roles: string[];
  location: string;
  email: string;
  yearsOfExperience: string;
  summary: string;
  resumePath: string;
  image: string | null;
  /** transparent cut-out used in the hero, standing in front of the universe */
  heroImage: string | null;
  socials: SocialLink[];
}

export interface PlanetContent {
  heading: string;
  body: string;
  highlights: string[];
}

export interface Planet {
  id: PlanetId;
  order: number;
  name: string;
  chapter: string;
  shortDescription: string;
  /** Anchor the planet's "explore" button scrolls to. */
  href: `#${string}`;
  hrefLabel: string;
  content: PlanetContent;
  /** UI swatch colours (chapter chips, badges, static fallback) */
  colors: [string, string, string];
  visual: {
    radius: number;
    orbitRadius: number;
    /** starting angle on its orbit, radians */
    angle: number;
    /** orbital inclination, radians */
    incline: number;
    /** radians per second — kept tiny so shots stay composed */
    orbitSpeed: number;
    rotationSpeed: number;
    axialTilt: number;
    /** file name (without extension) in /public/textures/{hd|sd} */
    texture: string;
    night?: string;
    roughClouds?: string;
    atmosphere: { color: string; strength: number } | null;
    ring: { texture: string; inner: number; outer: number } | null;
  };
}

export interface Galaxy {
  id: GalaxyId;
  name: string;
  description: string;
  href: `#${string}`;
  hrefLabel: string;
  position: Vec3;
  rotation: Vec3;
  radius: number;
  arms: number;
  spin: number;
  randomness: number;
  insideColor: string;
  outsideColor: string;
  /** particle count at "high" quality; scaled down on weaker devices */
  count: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
  category: "milestone" | "certification" | "award" | "learning" | "professional";
  image?: { src: string; alt: string };
  /** true while the entry still contains template text you should replace */
  placeholder?: boolean;
  link?: ExternalLink;
}

export type MockupKind = "dashboard" | "web-app" | "mobile-app" | "data-table" | "list-app";

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  overview: string;
  role: string;
  technologies: string[];
  problem: string;
  solution: string;
  features: string[];
  outcomes: string[];
  mockup: MockupKind;
  screenshots?: ProjectMedia[];
  /** Related products with independent galleries and case-study details. */
  variants?: ProjectVariant[];
  /** optional animated story cards that replace the plain details list (all six cards share one size) */
  story?: ProjectStory;
  /** optional step-by-step user flows shown under the details */
  flows?: { title: string; steps: string[] }[];
  link?: ExternalLink;
}

export type ProjectVariant = Omit<Project, "variants"> & { tabLabel: string };

export interface Experience {
  id: string;
  company: string;
  title: string;
  type: "full-time" | "internship" | "contract" | "education";
  start: string;
  end: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  placeholder?: boolean;
  link?: ExternalLink;
}

export type Proficiency = "Daily driver" | "Production experience" | "Working knowledge" | "Currently learning";

export interface Skill {
  name: string;
  description: string;
  proficiency: Proficiency;
  placeholder?: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: Skill[];
}

export interface AboutContent {
  intro: string;
  background: string;
  philosophy: { title: string; text: string }[];
  interests: string[];
  enjoyBuilding: string[];
  languages: string[];
  objectives: string[];
  futureGoals: { title: string; text: string }[];
  learning: string[];
  beyondCode: { title: string; text: string }[];
}

/**
 * One item in a case-study gallery.
 * - "image" (default): an illustration shown as-is.
 * - "screen": a real UI screen shown inside a desktop mockup; long screens scroll.
 * - "video": a walkthrough video shown inside a desktop mockup.
 * - "phones": up to three mobile screens, each in its own phone mockup.
 * - "laptops": two web screens, each in its own laptop mockup.
 */
export interface ProjectMedia {
  src: string;
  alt: string;
  /** Brief explanation displayed below the selected mockup. */
  description?: string;
  /** Physical monitor aspect ratio; defaults to 16:10. */
  screenAspectRatio?: number;
  /** Editorial slide with an integrated monitor and short feature copy. */
  presentation?: { eyebrow: string; headline: string; layout: "split" | "center"; calloutLabel: string; calloutValue: string };
  kind?: "image" | "screen" | "video" | "phones" | "laptops";
  /** for "phones" / "laptops": the screens shown side by side (each scrolls on its own) */
  screens?: { src: string; label: string }[];
  /** small preview for the thumbnail rail (defaults to src) */
  thumb?: string;
  /** a finished, self-contained design (slide or video with its own mockup): shown without the desktop frame or caption strip */
  bare?: boolean;
  /** still frame shown before a video plays */
  poster?: string;
}

/** Short, card-sized copy for the animated case-study stack. */
export interface ProjectStory {
  /** Optional extra room for longer mobile case-study copy. */
  mobileCardHeight?: number;
  role: { org: string; lead: string; steps: string[] };
  techCaption: string;
  problem: { lead: string; points: string[]; meta?: string };
  solution: { lead: string; meterLabel: string; meterRight?: string; meterValue?: number; ops: string[]; note: string; meta?: string };
  features: { label: string; icon: "login" | "list" | "collect" | "receipt" | "onboard" | "handover" | "card" | "transfer" | "rewards" | "deposit" | "search" | "shopping" | "video" | "tracking" }[];
  outcomes: string[];
}
