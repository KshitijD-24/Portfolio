import type { Galaxy, Planet } from "@/types";
import { profile } from "./portfolio";
import { experience, internships } from "./experience";
import { projects } from "./projects";
import { achievements } from "./achievements";
import { skillCategories } from "./skills";

/**
 * The eight planets = eight portfolio chapters, Mercury → Neptune, in page order.
 * Content is derived from the other data files, so editing those files updates
 * the planet panels automatically. Visual values tune the 3D scene; orbit speeds
 * are tuned so every planet visibly, slowly circles the black hole.
 */
export const planets: Planet[] = [
  {
    id: "mercury",
    order: 1,
    name: "Mercury",
    chapter: "About Me",
    shortDescription: "Who I am and how I design.",
    href: "#about",
    hrefLabel: "Read about me",
    content: {
      heading: "A designer who turns complexity into clarity",
      body: profile.summary,
      highlights: ["Clarity over complexity", "Solving meaningful problems", "Curious beyond the screen"],
    },
    colors: ["#8d8a86", "#5c5955", "#c9c4bc"],
    visual: {
      radius: 1.3, orbitRadius: 62, angle: 2.25, incline: 0.04, orbitSpeed: 0.13, rotationSpeed: 0.075, axialTilt: 0.03,
      texture: "mercury", atmosphere: null, ring: null,
    },
  },
  {
    id: "venus",
    order: 2,
    name: "Venus",
    chapter: "Skills",
    shortDescription: "My craft, tools and domain.",
    href: "#skills",
    hrefLabel: "Explore my skills",
    content: {
      heading: "My design toolkit",
      body: "Figma at the core — from research and wireframes to high-fidelity UI, prototypes and design systems.",
      highlights: skillCategories.map((c) => `${c.name}: ${c.skills.map((s) => s.name).join(", ")}`),
    },
    colors: ["#e8c48a", "#c98d44", "#f6e2bd"],
    visual: {
      radius: 2.7, orbitRadius: 84, angle: 2.8, incline: 0.03, orbitSpeed: 0.105, rotationSpeed: 0.045, axialTilt: 0.05,
      texture: "venus", atmosphere: { color: "#f3c98b", strength: 1.1 }, ring: null,
    },
  },
  {
    id: "earth",
    order: 3,
    name: "Earth",
    chapter: "Career",
    shortDescription: "Where I design today.",
    href: "#career",
    hrefLabel: "View my career",
    content: {
      heading: "Where I build",
      body: experience[0] ? `${experience[0].title} · ${experience[0].company}. ${experience[0].summary}` : "",
      highlights: experience.map((e) => `${e.title} · ${e.company} (${e.start} – ${e.end})`),
    },
    colors: ["#1b3d73", "#3f6b3a", "#f2f2f2"],
    visual: {
      radius: 3, orbitRadius: 108, angle: 3.35, incline: 0.0, orbitSpeed: 0.085, rotationSpeed: 0.09, axialTilt: 0.41,
      texture: "earth_day", night: "earth_night", roughClouds: "earth_rough_clouds",
      atmosphere: { color: "#4f8dff", strength: 1.25 }, ring: null,
    },
  },
  {
    id: "mars",
    order: 4,
    name: "Mars",
    chapter: "Internships",
    shortDescription: "Where my design career started.",
    href: "#internships",
    hrefLabel: "View internships",
    content: {
      heading: "Where it started",
      body: "Three design internships in 2025 that built my foundations — UI systems, onboarding flows and design-system basics.",
      highlights: internships.map((i) => `${i.title} · ${i.company} (${i.start} – ${i.end})`),
    },
    colors: ["#b5532a", "#7a3216", "#e3a273"],
    visual: {
      radius: 2.1, orbitRadius: 134, angle: 3.9, incline: 0.03, orbitSpeed: 0.07, rotationSpeed: 0.083, axialTilt: 0.44,
      texture: "mars", atmosphere: { color: "#e39a6c", strength: 0.45 }, ring: null,
    },
  },
  {
    id: "jupiter",
    order: 5,
    name: "Jupiter",
    chapter: "Projects",
    shortDescription: "Selected case studies.",
    href: "#projects",
    hrefLabel: "Open the case studies",
    content: {
      heading: "Selected work across industries",
      body: `${projects.length} case studies across web, mobile and enterprise products.`,
      highlights: projects.map((p) => `${p.name} — ${p.category}`),
    },
    colors: ["#d9b38c", "#a0673d", "#f1e3cf"],
    visual: {
      radius: 7.2, orbitRadius: 176, angle: 4.5, incline: 0.02, orbitSpeed: 0.054, rotationSpeed: 0.12, axialTilt: 0.05,
      texture: "jupiter", atmosphere: { color: "#e8c9a0", strength: 0.55 }, ring: null,
    },
  },
  {
    id: "saturn",
    order: 6,
    name: "Saturn",
    chapter: "Achievements",
    shortDescription: "Milestones and designathons.",
    href: "#achievements",
    hrefLabel: "See achievements",
    content: {
      heading: "Milestones along the way",
      body: "Designathons and education.",
      highlights: achievements.map((a) => a.title),
    },
    colors: ["#e6cf9e", "#b8935a", "#f6ead0"],
    visual: {
      radius: 6, orbitRadius: 226, angle: 5.1, incline: 0.03, orbitSpeed: 0.044, rotationSpeed: 0.105, axialTilt: 0.47,
      texture: "saturn", atmosphere: { color: "#f0d9a8", strength: 0.45 },
      ring: { texture: "saturn_ring", inner: 1.24, outer: 2.27 },
    },
  },
  {
    id: "uranus",
    order: 7,
    name: "Uranus",
    chapter: "Resume",
    shortDescription: "My journey in one document.",
    href: "#resume",
    hrefLabel: "Get my resume",
    content: {
      heading: "My professional journey, in one document",
      body: `${profile.yearsOfExperience} years of product design — experience, projects and skills in a single PDF.`,
      highlights: ["Download the PDF", "Or view it in your browser"],
    },
    colors: ["#9fd8e0", "#6fb6c4", "#d8f2f5"],
    visual: {
      radius: 4.4, orbitRadius: 270, angle: 5.7, incline: 0.02, orbitSpeed: 0.036, rotationSpeed: 0.09, axialTilt: 1.71,
      texture: "uranus", atmosphere: { color: "#a8e6f0", strength: 0.8 }, ring: null,
    },
  },
  {
    id: "neptune",
    order: 8,
    name: "Neptune",
    chapter: "Contact",
    shortDescription: "Let's build something together.",
    href: "#contact",
    hrefLabel: "Get in touch",
    content: {
      heading: "Let's build something out of this world",
      body: "Open to conversations about product design, UX for complex products, and new opportunities.",
      highlights: profile.socials.map((s) => s.label),
    },
    colors: ["#2f5fd0", "#1d3a8a", "#7fa6ff"],
    visual: {
      radius: 4.2, orbitRadius: 310, angle: 6.25, incline: 0.03, orbitSpeed: 0.031, rotationSpeed: 0.098, axialTilt: 0.49,
      texture: "neptune", atmosphere: { color: "#5a86ff", strength: 0.9 }, ring: null,
    },
  },
];

export const planetById = Object.fromEntries(planets.map((p) => [p.id, p])) as Record<Planet["id"], Planet>;

/** Distant galaxies — each one is a dimension of the portfolio. */
export const galaxies: Galaxy[] = [
  {
    id: "career", name: "Career Galaxy",
    description: "Every role and responsibility that shaped me as an engineer.",
    href: "#career", hrefLabel: "Travel to Career",
    position: [700, 160, -1050], rotation: [1.0, 0.3, 0.4], radius: 70, arms: 3, spin: 1.1, randomness: 0.32,
    insideColor: "#ffe2b8", outsideColor: "#8fa8ff", count: 26000,
  },
  {
    id: "projects", name: "Project Galaxy",
    description: "Fintech & banking products — dashboards, mobile apps and core systems.",
    href: "#projects", hrefLabel: "Travel to Projects",
    position: [1050, -120, -600], rotation: [1.2, -0.5, 0.2], radius: 90, arms: 4, spin: 0.9, randomness: 0.28,
    insideColor: "#ffd9a0", outsideColor: "#b8c6ff", count: 32000,
  },
  {
    id: "skills", name: "Skills Galaxy",
    description: "The languages, frameworks and patterns I build with.",
    href: "#skills", hrefLabel: "Travel to Skills",
    position: [300, 260, -1150], rotation: [0.6, 0.9, -0.3], radius: 60, arms: 2, spin: 1.5, randomness: 0.36,
    insideColor: "#fff0d8", outsideColor: "#a5b8ff", count: 20000,
  },
  {
    id: "achievements", name: "Achievement Galaxy",
    description: "Milestones, certifications and moments worth remembering.",
    href: "#achievements", hrefLabel: "Travel to Achievements",
    position: [900, 330, -850], rotation: [1.4, 0.2, 0.7], radius: 55, arms: 5, spin: 0.8, randomness: 0.25,
    insideColor: "#ffe8c4", outsideColor: "#ffb36b", count: 20000,
  },
  {
    id: "personal", name: "Personal Galaxy",
    description: "The person behind the code — philosophy, interests and goals.",
    href: "#about", hrefLabel: "Travel to About",
    position: [600, -260, -1000], rotation: [1.05, 0.3, -0.5], radius: 75, arms: 3, spin: 1.25, randomness: 0.4,
    insideColor: "#fff6ea", outsideColor: "#c3a6ff", count: 24000,
  },
];
