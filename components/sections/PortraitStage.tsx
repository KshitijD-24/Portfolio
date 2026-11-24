"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { BadgeCheck, Layers, Sparkles } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Chip {
  icon: "years" | "products" | "craft";
  title: string;
  text: string;
}

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  chips: Chip[];
}

const icons: Record<Chip["icon"], ReactNode> = {
  years: <Sparkles className="size-4" aria-hidden />,
  products: <Layers className="size-4" aria-hidden />,
  craft: <BadgeCheck className="size-4" aria-hidden />,
};

// stage coordinate system (scaled uniformly to the container)
const VB_W = 400;
const VB_H = 640;
const RINGS = [
  { cx: 200, cy: 352, rx: 232, ry: 44, dur: 24, color: "#fca311", planet: "#fca311", r: 6, reverse: false },
  { cx: 200, cy: 232, rx: 168, ry: 30, dur: 16, color: "#7fa6ff", planet: "#9db8ff", r: 4.5, reverse: true },
];

function ellipsePath(cx: number, cy: number, rx: number, ry: number, reverse: boolean) {
  // two arcs = a closed ellipse, starting at the right-most point
  const sweep = reverse ? 0 : 1;
  return `M ${cx + rx} ${cy} A ${rx} ${ry} 0 1 ${sweep} ${cx - rx} ${cy} A ${rx} ${ry} 0 1 ${sweep} ${cx + rx} ${cy}`;
}

/** One layer of orbit rings. `front` keeps only the near (lower) half, drawn over the photo. */
function Orbits({ front, animate }: { front: boolean; animate: boolean }) {
  const clipId = front ? "stage-front-clip" : undefined;
  const tag = front ? "f" : "b";
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${front ? "z-20" : "z-0"}`}
      aria-hidden
    >
      <defs>
        {RINGS.map((ring, i) => (
          <radialGradient key={i} id={`planet-glow-${i}-${tag}`}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor={ring.planet} />
            <stop offset="1" stopColor={ring.planet} stopOpacity="0" />
          </radialGradient>
        ))}
        {front && (
          <clipPath id={clipId}>
            {RINGS.map((ring, i) => (
              <rect key={i} x={-200} y={ring.cy} width={VB_W + 400} height={ring.ry + 20} />
            ))}
          </clipPath>
        )}
      </defs>
      <g clipPath={front ? `url(#${clipId})` : undefined}>
        {RINGS.map((ring, i) => {
          const d = ellipsePath(ring.cx, ring.cy, ring.rx, ring.ry, ring.reverse);
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={ring.color} strokeOpacity={front ? 0.5 : 0.28} strokeWidth={1.2} />
              <path d={d} fill="none" stroke={ring.color} strokeOpacity={0.08} strokeWidth={8} />
              <g>
                <circle r={ring.r * 2.6} fill={`url(#planet-glow-${i}-${tag})`} opacity={0.55} />
                <circle r={ring.r} fill={ring.planet} />
                {animate ? (
                  <animateMotion dur={`${ring.dur}s`} repeatCount="indefinite" path={d} />
                ) : (
                  <animateMotion dur="1s" fill="freeze" keyPoints="0.82;0.82" keyTimes="0;1" calcMode="linear" path={d} />
                )}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

const chipPos = [
  "sm:absolute sm:-left-6 sm:top-[17%]",
  "sm:absolute sm:-right-10 sm:top-[33%] [animation-delay:-2s]",
  "sm:absolute sm:-left-4 sm:bottom-[17%] [animation-delay:-4s]",
];

/**
 * Full-length portrait standing on a glowing orbit stage: tilted orbit rings
 * wrap around the figure (back halves behind the photo, front halves over it),
 * planets travel along them and highlight chips float beside the image.
 * Motion pauses for visitors who prefer reduced motion.
 */
export function PortraitStage({ src, alt, width, height, chips }: Props) {
  const reduced = useReducedMotion();
  return (
    <div>
      <div className="relative mx-auto h-[520px] w-full max-w-lg sm:h-[640px] lg:h-[700px]">
        {/* backlight so the dark suit separates from space */}
        <div className="absolute left-1/2 top-[5%] h-[64%] w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(229,229,229,0.13),rgba(229,229,229,0.04)_55%,transparent)] blur-2xl" aria-hidden />
        <div className="absolute left-1/2 top-[2%] h-[20%] w-[45%] -translate-x-1/2 animate-glow rounded-full bg-[radial-gradient(closest-side,rgba(252,163,17,0.22),transparent)] blur-2xl" aria-hidden />

        <Orbits front={false} animate={!reduced} />

        {/* glowing stage under the sneakers */}
        <div className="absolute bottom-[0.5%] left-1/2 h-10 w-[56%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(252,163,17,0.42),rgba(252,163,17,0.08)_60%,transparent)] blur-md" aria-hidden />
        <div className="absolute bottom-[2%] left-1/2 h-5 w-[38%] -translate-x-1/2 animate-glow rounded-[50%] border border-orange/40" aria-hidden />

        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 14rem, 45vw"
          className="relative z-10 mx-auto h-full w-auto object-contain object-bottom [filter:drop-shadow(0_0_1.5px_rgba(255,196,130,0.45))_drop-shadow(0_0_28px_rgba(255,255,255,0.1))]"
        />

        <Orbits front animate={!reduced} />

        {["left-[10%] top-[14%]", "right-[12%] top-[8%] [animation-delay:1.2s]", "left-[16%] bottom-[28%] [animation-delay:2.1s]", "right-[8%] bottom-[44%] [animation-delay:0.6s]"].map((pos) => (
          <span key={pos} className={`absolute z-20 size-1 animate-twinkle rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] ${pos}`} aria-hidden />
        ))}

        {/* tablet/desktop: chips float beside the image */}
        <ul className="hidden sm:contents">
          {chips.map((c, i) => (
            <ChipItem key={c.title} chip={c} className={`z-30 animate-float ${chipPos[i] ?? ""}`} />
          ))}
        </ul>
      </div>

      {/* mobile: chips float in a row under the image so they never cover it */}
      <ul className="mt-6 flex flex-wrap justify-center gap-3 sm:hidden">
        {chips.map((c, i) => (
          <ChipItem key={c.title} chip={c} className={`animate-float ${["", "[animation-delay:-2s]", "[animation-delay:-4s]"][i] ?? ""}`} />
        ))}
      </ul>
    </div>
  );
}

function ChipItem({ chip, className }: { chip: Chip; className: string }) {
  return (
    <li className={`hud hud-lite flex max-w-[12rem] items-center gap-3 px-3.5 py-2.5 ${className}`}>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-orange/15 text-orange">{icons[chip.icon]}</span>
      <span className="leading-tight">
        <span className="block font-display text-sm text-white">{chip.title}</span>
        <span className="block text-[0.7rem] text-mist/70">{chip.text}</span>
      </span>
    </li>
  );
}
