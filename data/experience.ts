import type { Experience } from "@/types";

/**
 * Career timeline (newest first) — from Kshitij Dorage's resume.
 * Optional: link: { label: "View credential", href: "https://…" }
 */
export const experience: Experience[] = [
  {
    id: "idsspl",
    company: "IDSSPL Technologies Pvt. Ltd.",
    title: "UI/UX Designer",
    type: "full-time",
    start: "Jun 2026",
    end: "Present",
    location: "Goregaon, Mumbai · Fintech",
    summary:
      "Designing end-to-end experiences for banking products: Core Banking Solution, Corporate Banking with its Admin Panel, Internet Banking, a Mobile Banking App and a Pigmy Agents App.",
    responsibilities: [
      "Design enterprise B2B interfaces — an Admin Panel where bank staff onboard corporate companies and create their accounts, and the Corporate Banking dashboard their accountants and finance teams use",
      "Design web and mobile banking interfaces focused on clarity, trust and ease of use",
      "Create user flows, wireframes and high-fidelity Figma prototypes for onboarding, dashboards, fund transfers and transaction journeys",
      "Simplify complex financial data into clear dashboards, tables and visual hierarchies",
      "Build and maintain reusable UI components and style guidelines across all banking products",
      "Prepare developer handoff files with specs, spacing, states and interactions",
    ],
    technologies: ["Figma", "Dashboard Design", "Design Systems", "Prototyping", "Developer Handoff"],
    contributions: [
      "Turning business and regulatory requirements into buildable designs with developers, product managers and stakeholders",
      "Keeping every banking product consistent through a shared component library and style guidelines",
    ],
  },
  {
    id: "unitres",
    company: "UnitresTech Solutions Pvt. Ltd.",
    title: "UI/UX Designer",
    type: "full-time",
    start: "Oct 2025",
    end: "May 2026",
    location: "Mumbai",
    summary:
      "Designed BMT (Book My Ticket), a B2B travel booking platform that lets travel agents search, quote, book and manage flights and hotels for their clients.",
    responsibilities: [
      "Designed the end-to-end quotation flow: agents create a customer request, compare and pin 4–5 options, add their markup, send a quotation PDF and book the option the client picks",
      "Designed flight search and booking for one-way, round-trip and multi-city trips, including fare comparison, a 4-step booking flow with seat selection, and cancellation and date change screens",
      "Designed the hotel booking module, covering search, hotel details, room types and plans, cancellation policies and multi-room combo bookings",
      "Worked with developers and product managers through design reviews and handoff",
    ],
    technologies: ["Figma", "B2B Dashboards", "User Flows", "Design System", "Developer Handoff"],
    contributions: ["Built a reusable component library to keep 250+ screens and components consistent"],
  },
];

/** Internships (Uranus). */
export const internships: Experience[] = [
  {
    id: "zidio",
    company: "Zidio Development",
    title: "UI/UX Designer — Intern",
    type: "internship",
    start: "Jun 2025",
    end: "Oct 2025",
    location: "Remote",
    summary: "Designed an e-learning website and a task management SaaS dashboard.",
    responsibilities: [
      "Designed LearnHub, an e-learning website with 40+ high-fidelity screens for course browsing, course details and learner dashboards",
      "Designed a Task Management SaaS web dashboard with 20+ screens for task creation, tracking and team collaboration",
      "Worked with cross-functional teams to implement design solutions on schedule",
    ],
    technologies: ["E-learning", "SaaS Dashboards", "High-fidelity UI"],
    contributions: ["Improved navigation clarity on LearnHub by 30%"],
  },
  {
    id: "skillcraft",
    company: "SkillCraft Technology",
    title: "UI/UX Designer — Intern",
    type: "internship",
    start: "May 2025",
    end: "Jun 2025",
    location: "Remote",
    summary: "Designed high-fidelity mockups and user onboarding flows for web and mobile applications.",
    responsibilities: [
      "Designed high-fidelity mockups and user onboarding flows for web and mobile applications",
      "Took part in agile design sprints, rapid prototyping and design reviews",
    ],
    technologies: ["High-fidelity Mockups", "Onboarding Flows", "Rapid Prototyping"],
    contributions: ["Improved user experience by revising designs based on feedback"],
  },
  {
    id: "codetech",
    company: "Codetech IT Solutions",
    title: "UI/UX Designer — Intern",
    type: "internship",
    start: "Apr 2025",
    end: "May 2025",
    location: "Remote",
    summary: "Built design system foundations — colours, typography, components — for a consistent UI across platforms.",
    responsibilities: [
      "Built design system foundations (colours, typography, components) for a consistent UI across platforms",
      "Worked with developers to make sure designs were built accurately",
    ],
    technologies: ["Design Systems", "Typography", "Visual Hierarchy"],
    contributions: ["Redesigned application screens to improve visual hierarchy, readability and usability"],
  },
];
