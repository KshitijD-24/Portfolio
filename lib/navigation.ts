/** Shared reading order for desktop, mobile and footer navigation. */
export const navigationItems = [
  { label: "Home", href: "#home", match: ["home", "solar-system"] },
  { label: "About", href: "#about", match: ["about"] },
  { label: "Projects", href: "#projects", match: ["projects"] },
  { label: "Skills", href: "#skills", match: ["skills"] },
  { label: "Career", href: "#career", match: ["career", "internships"] },
  { label: "Achievements", href: "#achievements", match: ["achievements"] },
  { label: "Resume", href: "#resume", match: ["resume"] },
  { label: "Contact", href: "#contact", match: ["contact"] },
];

export const sectionIds = navigationItems.flatMap((item) => item.match);
