"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Measures every [data-star] element inside its parent and draws thin
 * orbital lines between them in order — a live constellation that adapts
 * to any layout or screen size.
 */
export function ConstellationLines() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const svg = svgRef.current;
    const parent = svg?.parentElement;
    if (!svg || !parent) return;
    const measure = () => {
      const pr = parent.getBoundingClientRect();
      const stars = Array.from(parent.querySelectorAll<HTMLElement>("[data-star]"));
      setBox({ w: pr.width, h: pr.height });
      setPoints(
        stars.map((s) => {
          const r = s.getBoundingClientRect();
          return { x: r.left - pr.left + r.width / 2, y: r.top - pr.top + 18 };
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <svg ref={svgRef} className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${box.w || 1} ${box.h || 1}`} aria-hidden>
      <defs>
        <linearGradient id="constellation" x1="0" x2="1">
          <stop offset="0" stopColor="#fca311" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e5e5e5" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      {d && <path d={d} fill="none" stroke="url(#constellation)" strokeWidth="1" strokeDasharray="3 6" />}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="7" fill="#fca311" opacity="0.12" />
          <circle cx={p.x} cy={p.y} r="2.5" fill="#fca311" />
        </g>
      ))}
    </svg>
  );
}
