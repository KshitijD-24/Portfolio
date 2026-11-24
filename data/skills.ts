import type { SkillCategory } from "@/types";

/**
 * Skills constellation — from Kshitij Dorage's resume.
 * Honest labels instead of percentages:
 * "Daily driver" | "Production experience" | "Working knowledge" | "Currently learning"
 * Review the labels and adjust them to how you'd describe yourself.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "tools",
    name: "Tools",
    skills: [
      { name: "Figma", description: "Flows, wireframes, high-fidelity UI, prototypes and design systems.", proficiency: "Daily driver" },
      { name: "FigJam", description: "Workshops, journey maps and flow mapping.", proficiency: "Production experience" },
      { name: "Framer", description: "Interactive prototypes and websites.", proficiency: "Working knowledge" },
      { name: "Adobe XD", description: "UI design and prototyping.", proficiency: "Working knowledge" },
      { name: "Wix Studio", description: "Responsive websites.", proficiency: "Working knowledge" },
    ],
  },
  {
    id: "ux",
    name: "UX Design",
    skills: [
      { name: "User Research", description: "Interviews and research to find pain points.", proficiency: "Production experience" },
      { name: "Usability Testing", description: "Testing key journeys and iterating on findings.", proficiency: "Production experience" },
      { name: "Journey Mapping", description: "User personas and end-to-end journey maps.", proficiency: "Production experience" },
      { name: "Info Architecture", description: "Structuring complex products and navigation.", proficiency: "Production experience" },
      { name: "UX Audit", description: "Competitive analysis and audits to find usability gaps.", proficiency: "Production experience" },
    ],
  },
  {
    id: "ui",
    name: "UI Design",
    skills: [
      { name: "High-Fidelity UI", description: "Polished screens for web and mobile products.", proficiency: "Daily driver" },
      { name: "Dashboards", description: "Data-heavy dashboards, tables and visual hierarchy.", proficiency: "Daily driver" },
      { name: "Responsive", description: "Responsive and mobile-first layouts.", proficiency: "Production experience" },
      { name: "Typography", description: "Type and colour theory for readable, accessible UI.", proficiency: "Production experience" },
    ],
  },
  {
    id: "prototyping",
    name: "Prototyping & Wireframing",
    skills: [
      { name: "Wireframes", description: "Low- and high-fidelity wireframes.", proficiency: "Daily driver" },
      { name: "User Flows", description: "Onboarding, booking, quotation and transaction journeys.", proficiency: "Daily driver" },
      { name: "Prototypes", description: "Interactive prototypes for testing and handoff.", proficiency: "Production experience" },
      { name: "Micro-interactions", description: "Motion details that make states clear.", proficiency: "Production experience" },
    ],
  },
  {
    id: "systems",
    name: "Design Systems",
    skills: [
      { name: "Components", description: "Reusable component libraries for 250+ screens.", proficiency: "Daily driver" },
      { name: "Style Guides", description: "Guidelines that keep products consistent.", proficiency: "Production experience" },
      { name: "Auto Layout", description: "Responsive, maintainable Figma components.", proficiency: "Daily driver" },
      { name: "Variants", description: "Component states and variants.", proficiency: "Production experience" },
      { name: "Design Tokens", description: "Colour, type and spacing foundations.", proficiency: "Working knowledge" },
    ],
  },
  {
    id: "domain",
    name: "Domain",
    skills: [
      { name: "Fintech & Banking", description: "Core, corporate, internet and mobile banking.", proficiency: "Production experience" },
      { name: "Travel Booking", description: "B2B flight and hotel booking for travel agents.", proficiency: "Production experience" },
      { name: "E-commerce", description: "Quick-commerce shopping journeys.", proficiency: "Working knowledge" },
      { name: "E-learning", description: "Course browsing and learner dashboards.", proficiency: "Production experience" },
      { name: "SaaS", description: "Task management and collaboration dashboards.", proficiency: "Production experience" },
      { name: "B2B Enterprise", description: "Data-heavy dashboards and admin panels.", proficiency: "Production experience" },
    ],
  },
  {
    id: "collaboration",
    name: "Collaboration",
    skills: [
      { name: "Dev Handoff", description: "Specs, spacing, states and interactions.", proficiency: "Daily driver" },
      { name: "Agile / Scrum", description: "Sprints, reviews and rapid prototyping.", proficiency: "Production experience" },
      { name: "Stakeholders", description: "Turning business and regulatory needs into designs.", proficiency: "Production experience" },
      { name: "Product Thinking", description: "Human-centred design, design thinking and usability heuristics.", proficiency: "Production experience" },
    ],
  },
  {
    id: "dev",
    name: "Development (Basic)",
    skills: [
      { name: "HTML5", description: "Semantic markup.", proficiency: "Working knowledge" },
      { name: "CSS3", description: "Layout and styling.", proficiency: "Working knowledge" },
      { name: "JavaScript", description: "Basic interactivity.", proficiency: "Working knowledge" },
    ],
  },
];
