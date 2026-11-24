import type { Achievement } from "@/types";

/**
 * Achievements & milestones — from Kshitij Dorage's resume.
 * Optional: image: { src: "/images/cert.webp", alt: "…" }, link: { label: "View certificate", href: "https://…" }
 */
export const achievements: Achievement[] = [
  {
    id: "wireframed-2025",
    title: "Wireframed Designathon 2025",
    description:
      "Friends of Figma Mumbai — designed a senior-citizen-friendly mobile app in a 3-member team: large text and tap targets, high contrast, simple bill payments, one-tap calls to family and a quick SOS.",
    year: "Dec 2025",
    category: "milestone",
  },
  {
    id: "tutedude-2025",
    title: "Tutedude Designathon — Design Fusion",
    description: "Designed a solo-travel app to help travellers plan trips, discover destinations and travel safely — research to final UI within the designathon timeline.",
    year: "Jun 2025",
    category: "milestone",
  },
  {
    id: "bsc",
    title: "B.Sc. Computer Science",
    description: "Chhatrapati Shivaji Maharaj University, Navi Mumbai — coursework in UI design, web development and human-computer interaction.",
    year: "2023–2026",
    category: "learning",
  },
];
