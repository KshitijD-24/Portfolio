"use client";

import { useEffect, useState } from "react";
import { Orbit } from "lucide-react";
import { scrollToHash } from "@/lib/scroll";
import { cn } from "@/lib/cn";

/** Appears once the visitor has scrolled past the solar system. */
export function ReturnToSystemButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("solar-system");
    if (!target) return;
    const onScroll = () => setVisible(target.getBoundingClientRect().bottom < 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToHash("#solar-system")}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "sf-chip fixed bottom-5 right-5 z-40 py-2.5 pl-3 pr-4 text-[0.7rem] tracking-[0.2em] text-white transition-[opacity,translate,box-shadow,color] duration-1000 ease-[cubic-bezier(0.45,0,0.15,1)] hover:text-orange",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <Orbit className="size-4 text-orange" aria-hidden />
      <span className="hidden sm:inline">RETURN TO MY SOLAR SYSTEM</span>
      <span className="sm:hidden">MY SYSTEM</span>
    </button>
  );
}
