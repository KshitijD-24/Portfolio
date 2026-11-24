"use client";

import { useSyncExternalStore } from "react";
import type { GalaxyId, PlanetId } from "@/types";

/**
 * Tiny external store shared by the DOM UI and the R3F scene.
 * The 3D scene reads values imperatively in useFrame (no re-renders);
 * React components subscribe with selectors via useUniverse().
 */
export type WebGLStatus = "unknown" | "supported" | "unsupported";

export interface UniverseState {
  /** 0 → hero universe, 1 → personal solar system. Driven by GSAP ScrollTrigger. */
  progress: number;
  hoveredPlanet: PlanetId | null;
  selectedPlanet: PlanetId | null;
  hoveredGalaxy: GalaxyId | null;
  selectedGalaxy: GalaxyId | null;
  /** loader stage 0..1 */
  loadProgress: number;
  sceneReady: boolean;
  webgl: WebGLStatus;
}

const initialState: UniverseState = {
  progress: 0,
  hoveredPlanet: null,
  selectedPlanet: null,
  hoveredGalaxy: null,
  selectedGalaxy: null,
  loadProgress: 0,
  sceneReady: false,
  webgl: "unknown",
};

let state: UniverseState = initialState;
const listeners = new Set<() => void>();

export const universeStore = {
  getState: () => state,
  setState(partial: Partial<UniverseState>) {
    let changed = false;
    for (const key in partial) {
      const k = key as keyof UniverseState;
      if (partial[k] !== state[k]) {
        changed = true;
        break;
      }
    }
    if (!changed) return;
    state = { ...state, ...partial };
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useUniverse<T>(selector: (s: UniverseState) => T): T {
  return useSyncExternalStore(
    universeStore.subscribe,
    () => selector(universeStore.getState()),
    () => selector(initialState),
  );
}

/** Live world positions of planets, written by <Planet/> each frame, read by the camera. */
export const planetWorldPositions = new Map<PlanetId, { x: number; y: number; z: number }>();
