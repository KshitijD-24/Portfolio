import * as THREE from "three";
import type { Planet } from "@/types";

/** Shared orbital clock so the camera and the planets agree on positions within the same frame. */
export const orbitClock = { t: 0 };

/** World units per Schwarzschild radius of the central black hole. */
export const BH_SCALE = 2.5;
export const BH_BOUND = 26; // in rs
export const BH_DISK_IN = 3.0; // innermost stable circular orbit
export const BH_DISK_OUT = 15;
export const BH_WORLD_BOUND = BH_SCALE * BH_BOUND;

export function planetPosition(p: Planet, t: number, out: THREE.Vector3) {
  const v = p.visual;
  const a = v.angle + v.orbitSpeed * t;
  return out.set(Math.cos(a) * v.orbitRadius, Math.sin(a) * v.orbitRadius * Math.sin(v.incline), Math.sin(a) * v.orbitRadius);
}

/** Effective framing radius (Saturn's rings make it wider than the planet). */
export function framingRadius(p: Planet) {
  return p.visual.ring ? p.visual.radius * p.visual.ring.outer * 0.85 : p.visual.radius;
}

/** Live per-frame scene facts that UI and 3D components read without re-rendering. */
export const sceneState = {
  heroWeight: 1,
  systemWeight: 0,
  focusWeight: 0,
  /** easter egg: 0 → 1 while the black hole swallows the universe */
  collapse: 0,
  /** Bring the original hole into view before a collapse from another chapter. */
  singularityFocus: false,
  /** frames the black hole has rendered (the loader waits for it) */
  bhFrames: 0,
  /** brief brightening each time the black hole is clicked */
  bhPulse: 0,
  /** black hole centre on screen (CSS px) and its clickable radius */
  bhScreen: { x: -1e4, y: -1e4, r: 0, visible: false },
  planetsInteractive: false,
  galaxiesInteractive: true,
  activeAnchor: "home",
};
