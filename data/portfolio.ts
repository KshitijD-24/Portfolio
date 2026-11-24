import type { AboutContent, Profile } from "@/types";

/**
 * ✏️  EDIT ME — your core identity.
 * Anything in [SQUARE BRACKETS] is a placeholder that should be replaced
 * before you publish. Search the /data folder for "[" to find them all.
 */
export const profile: Profile = {
  name: "Kshitij Dorage",
  shortName: "Kshitij",
  initials: "KD",
  role: "UI/UX & Product Designer",
  headline: "UI/UX Designer | Product Designer | Web & Mobile Apps | Fintech & Banking",
  roles: ["UI/UX Designer", "Product Designer", "Web & Mobile Apps"],
  location: "Mumbai, Maharashtra, India",
  email: "kshitijdorage26@gmail.com",
  yearsOfExperience: "2+",
  summary:
    "Product Designer with 2+ years of combined professional and freelance experience designing web and mobile products across fintech, banking, travel booking, e-commerce, e-learning and SaaS — from user research and user flows to high-fidelity UI, prototyping, design systems and developer handoff.",
  resumePath: "/resume.pdf",
  /** Full-length transparent cut-out shown on the About "orbit stage" (null shows initials) */
  image: "/images/kshitij-full.webp",
  /** Optional transparent cut-out for the hero (null = no photo in the hero) */
  heroImage: null,
  socials: [
    { label: "Email", href: "mailto:kshitijdorage26@gmail.com", icon: "mail" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kshitij-dorage-1a098b31b", icon: "linkedin" },
    { label: "Behance", href: "https://www.behance.net/kshitijdorage1", icon: "behance" },
  ],
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const siteConfig = {
  title: `${profile.name} — UI/UX & Product Designer`,
  description:
    "Explore the interactive 3D universe portfolio of Kshitij Dorage, a Mumbai-based UI/UX and product designer with 2+ years designing web and mobile products across fintech, banking, travel booking, e-commerce, e-learning and SaaS.",
  tagline: "Explore my universe — every planet tells a story.",
  keywords: [
    "Kshitij Dorage",
    "UI/UX designer",
    "product designer",
    "fintech designer",
    "banking UX",
    "travel booking UX",
    "B2B dashboards",
    "dashboard design",
    "design systems",
    "Figma",
    "Mumbai",
  ],
};

export const about: AboutContent = {
  intro:
    "I'm Kshitij, a UI/UX and product designer in Mumbai. For 2+ years — across professional and freelance work — I've designed web and mobile products across fintech, banking, travel booking, e-commerce, e-learning and SaaS, turning complex workflows into simple, user-centred experiences.",
  background:
    "Today I design banking products at IDSSPL Technologies in Goregaon, Mumbai: the Core Banking Solution, Corporate Banking with its Admin Panel, Internet Banking, a Mobile Banking app and a Pigmy Agents app. Before that I designed BMT (Book My Ticket), a B2B travel booking platform for agents, at UnitresTech Solutions, after design internships at Zidio Development, SkillCraft Technology and Codetech IT Solutions. I studied a B.Sc. in Computer Science at Chhatrapati Shivaji Maharaj University, Navi Mumbai.",
  philosophy: [
    {
      title: "Clarity builds trust",
      text: "In banking every screen carries weight. Clear hierarchy, honest confirmation states and secure-feeling flows help people act with confidence.",
    },
    {
      title: "Make complex data decision-ready",
      text: "I turn dense financial data into clear dashboards, tables and visual hierarchies so users can decide faster.",
    },
    {
      title: "Systems keep products consistent",
      text: "Reusable components, style guides and precise developer handoff keep every product consistent — and make sure what ships matches the design.",
    },
  ],
  interests: ["Fintech & banking UX", "Design systems", "Data-heavy dashboards", "Accessibility", "Designathons"],
  enjoyBuilding: [
    "Enterprise B2B dashboards for finance teams",
    "Fund-transfer and transaction journeys that feel effortless",
    "Mobile-first banking apps with thumb-friendly navigation",
    "Component libraries and style guides that scale",
  ],
  languages: ["English — professional working", "Hindi — fluent", "Marathi — native"],
  objectives: [
    "Grow as a product designer shaping fintech and banking experiences end to end",
    "Bring human-centred, accessible design to complex enterprise software",
    "[Add a specific career objective]",
  ],
  futureGoals: [
    { title: "Own products end to end", text: "Lead research, strategy and UI for complete banking journeys." },
    { title: "Broaden the toolkit", text: "[Add a skill or tool you plan to learn next — e.g. motion design, design-to-code.]" },
    { title: "Share knowledge", text: "[Add how you want to contribute — writing, design communities, mentoring.]" },
  ],
  learning: ["[Currently learning #1]", "[Currently learning #2]", "[Currently learning #3]"],
  beyondCode: [
    {
      title: "Design communities",
      text: "I take part in designathons — a senior-citizen-friendly app at Friends of Figma Mumbai's Wireframed, and a solo-travel app at Tutedude's Design Fusion.",
    },
    { title: "[Hobby]", text: "[Another interest — travel, sport, music, reading…]" },
    { title: "My journey", text: "[A short personal story: how you discovered UI/UX and what keeps you curious.]" },
  ],
};
