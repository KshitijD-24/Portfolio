"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { detectQuality, detectWebGL, type QualitySettings } from "@/lib/device";
import { universeStore, useUniverse } from "@/lib/universe-store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { StaticUniverse } from "./StaticUniverse";
const PlanetInfoPanel = dynamic(() => import("@/components/planets/PlanetInfoPanel").then((m) => m.PlanetInfoPanel));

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
  const selectedPlanet = useUniverse((s) => s.selectedPlanet);
  const [panelRequested, setPanelRequested] = useState(false);

  useEffect(() => {
    if (selectedPlanet) setPanelRequested(true);
  }, [selectedPlanet]);

  useEffect(() => {
    universeStore.setState({ webgl: detectWebGL() ? "supported" : "unsupported" });
    setQuality(detectQuality());
  }, []);

  // Paint the lightweight page first; enhance it with WebGL during idle time.
  useEffect(() => {
    let idle = 0;
    let timer = 0;
    let cancelled = false;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    timer = window.setTimeout(() => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(() => { if (!cancelled) setMount(true); }, { timeout: 1200 });
      else if (!cancelled) setMount(true);
    }, 1000);
    return () => {
      cancelled = true;
      if (idle) w.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
    };
  }, []);

  const show3D = webgl === "supported" && quality !== null && mount;

  return (
    <>
      <div className="fixed inset-0 z-0" aria-hidden={ready && webgl !== "unsupported"}>
        {/* Rendered in the initial HTML, so content never waits for the 3D scene. */}
        {(!ready || webgl === "unsupported") && (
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
      {panelRequested && <PlanetInfoPanel />}
    </>
  );
}
