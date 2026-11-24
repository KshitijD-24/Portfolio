"use client";

import { useEffect, useRef, useState } from "react";
import { universeStore, useUniverse } from "@/lib/universe-store";

const MAX_WAIT_MS = 30000;
const MIN_SHOW_MS = 1600;
const EXIT_MS = 1700;

/** readouts that change as loading progresses */
const STAGES: [number, string][] = [
  [0, "Initialising spacetime"],
  [20, "Loading typefaces"],
  [35, "Tracing photon geodesics"],
  [55, "Mapping planetary surfaces"],
  [80, "Igniting the accretion disk"],
  [96, "Opening the event horizon"],
];

const FACES = ["front", "back", "right", "left", "top", "bottom"] as const;

function Cube({ className }: { className: string }) {
  return (
    <div className={`cube ${className}`}>
      {FACES.map((f) => (
        <span key={f} className={`cube-face cube-${f}`} />
      ))}
    </div>
  );
}

/**
 * Server-rendered overlay (so it paints instantly) that stays up until the 3D
 * universe — black hole included — is actually drawing. A wireframe cube spins
 * while loading; when ready it collapses to a point of light, a shockwave ring
 * expands, and the overlay dissolves straight into the black hole.
 */
export function LoadingScreen() {
  const target = useUniverse((s) => (s.sceneReady || s.webgl === "unsupported" ? 1 : s.loadProgress));
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");
  const start = useRef(0);
  const timedOut = useRef(false);

  useEffect(() => {
    start.current = performance.now();
    universeStore.setState({ loadProgress: Math.max(universeStore.getState().loadProgress, 0.2) });
    document.fonts?.ready.then(() =>
      universeStore.setState({ loadProgress: Math.max(universeStore.getState().loadProgress, 0.32) }),
    );
    const t = window.setTimeout(() => {
      timedOut.current = true;
    }, MAX_WAIT_MS);
    return () => window.clearTimeout(t);
  }, []);

  // ease the displayed percentage toward the real target (never past 99 until ready)
  useEffect(() => {
    if (phase !== "loading") return;
    let raf = 0;
    const tick = () => {
      setShown((v) => {
        const goal = timedOut.current || target >= 1 ? 100 : Math.min(99, target * 100);
        const next = v + (goal - v) * 0.08;
        return Math.abs(goal - next) < 0.4 ? goal : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, phase]);

  useEffect(() => {
    if (shown < 100 || phase !== "loading") return;
    const wait = Math.max(0, MIN_SHOW_MS - (performance.now() - start.current));
    const t1 = window.setTimeout(() => setPhase("exit"), wait + 250);
    const t2 = window.setTimeout(() => setPhase("done"), wait + 250 + EXIT_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [shown, phase]);

  const pct = Math.round(shown);
  const stage = [...STAGES].reverse().find(([p]) => pct >= p)?.[1] ?? STAGES[0][1];

  return (
    <div className="loader" data-state={phase} aria-hidden={phase === "done"} role="status" aria-live="polite">
      <div className="relative flex flex-col items-center">
        <div className="loader-stage" aria-hidden>
          <div className="loader-shock" />
          <div className="loader-core" />
          <div className="cube-spin">
            <Cube className="cube-outer" />
            <Cube className="cube-inner" />
          </div>
        </div>
        <div className="loader-text mt-14 text-center">
          <p className="font-display text-3xl tabular-nums text-white">
            {pct}
            <span className="text-orange">%</span>
          </p>
          <p className="mt-4 font-display text-[0.68rem] tracking-[0.42em] text-orange">{stage.toUpperCase()}</p>
          <div className="mx-auto mt-4 h-px w-44 overflow-hidden bg-mist/10">
            <div className="h-full bg-gradient-to-r from-orange/40 to-orange" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
