"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { detectQuality, detectWebGL, type QualitySettings } from "@/lib/device";
import { universeStore, useUniverse } from "@/lib/universe-store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { StaticUniverse } from "./StaticUniverse";
import { PlanetInfoPanel } from "@/components/planets/PlanetInfoPanel";

const UniverseCanvas = dynamic(() => import("./UniverseCanvas"), { ssr: false, loading: () => null });

/**
 * The universe behind the ENTIRE page, hero to footer: one fixed WebGL canvas
 * whose camera is choreographed by scroll (see lib/shots.ts). Page content
 * scrolls over it. A static CSS universe paints instantly and stays as the
 * fallback when WebGL is unavailable.
 */
export function UniverseBackground() {
  const [quality, setQuality] = useState<QualitySettings | null>(null);
  const [mount, setMount] = useState(false);
  const webgl = useUniverse((s) => s.webgl);
  const ready = useUniverse((s) => s.sceneReady);
  const reduced = useReducedMotion();

  useEffect(() => {
    universeStore.setState({ webgl: detectWebGL() ? "supported" : "unsupported" });
    setQuality(detectQuality());
  }, []);

  // defer three.js until the page has loaded and the main thread is idle
  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const start = () => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setMount(true), { timeout: 900 });
      else timer = window.setTimeout(() => setMount(true), 150);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle) w.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
    };
  }, []);

  const show3D = webgl === "supported" && quality !== null && mount;

  return (
    <>
      <div className="fixed inset-0 z-0" aria-hidden={webgl !== "unsupported"}>
        {/* the static universe is only for devices without WebGL; everyone else waits behind the loader */}
        {webgl === "unsupported" && (
          <div className="absolute inset-0">
            <StaticUniverse interactive onSelect={(id) => universeStore.setState({ selectedPlanet: id })} />
          </div>
        )}
        {show3D && (
          <div className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ opacity: ready ? 1 : 0 }}>
            <UniverseCanvas quality={quality} reducedMotion={reduced} />
          </div>
        )}
      </div>
      <PlanetInfoPanel />
    </>
  );
}
