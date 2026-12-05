"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const items = [
  { label: "Home", href: "#home", match: ["home", "solar-system"] },
  { label: "About", href: "#about", match: ["about"] },
  { label: "Skills", href: "#skills", match: ["skills"] },
  { label: "Career", href: "#career", match: ["career", "internships"] },
  { label: "Projects", href: "#projects", match: ["projects"] },
  { label: "Achievements", href: "#achievements", match: ["achievements"] },
  { label: "Resume", href: "#resume", match: ["resume"] },
  { label: "Contact", href: "#contact", match: ["contact"] },
];

const sectionIds = ["home", "solar-system", "about", "skills", "career", "internships", "projects", "achievements", "resume", "contact"];

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Main"
        className={cn(
          "sf-bar pointer-events-auto flex w-full max-w-5xl items-center justify-between px-4 py-2.5 transition duration-700 sm:px-5",
          scrolled || open ? "glass shadow-[0_8px_40px_rgba(0,0,0,0.5)]" : "bg-transparent",
        )}
      >
        <a href="#home" className="flex items-center gap-2.5 font-display text-sm tracking-[0.2em] text-white" aria-label={`${profile.name} — back to top`}>
          <span className="relative grid size-7 place-items-center" aria-hidden>
            <span className="absolute inset-0 rounded-full border border-orange/70" />
            <span className="size-2 rounded-full bg-orange shadow-[0_0_10px_rgba(252,163,17,0.8)]" />
          </span>
          <span className="inline">{profile.initials}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((item) => {
            const isActive = item.match.includes(active);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition",
                    isActive ? "text-white" : "text-mist/65 hover:text-white",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-orange transition duration-300",
                      isActive ? "scale-100 opacity-100 shadow-[0_0_8px_rgba(252,163,17,0.9)]" : "scale-0 opacity-0",
                    )}
                    aria-hidden
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={profile.resumePath}
          download="Kshitij_Dorage_Resume.pdf"
          className="sf-btn sf-btn-ghost sf-btn-sm hidden !text-orange lg:inline-flex"
        >
          RESUME
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="glass pointer-events-auto absolute inset-x-4 top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl p-3 lg:hidden"
      >
        <ul className="grid gap-1">
          {items.map((item) => {
            const isActive = item.match.includes(active);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-sm tracking-[0.12em] uppercase",
                    isActive ? "bg-navy/70 text-white" : "text-mist/75",
                  )}
                >
                  {item.label}
                  {isActive && <span className="size-1.5 rounded-full bg-orange" aria-hidden />}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
