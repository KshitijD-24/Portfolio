export type QualityTier = "high" | "medium" | "low";

export interface QualitySettings {
  tier: QualityTier;
  textures: "hd" | "sd";
  skySize: number;
  stars: number;
  bhSteps: number;
  planetSegments: number;
  galaxyScale: number;
  veils: number;
  dust: number;
  maxDpr: number;
  msaa: number;
  chromatic: boolean;
  mistSteps: number;
}

const presets: Record<QualityTier, QualitySettings> = {
  high: { tier: "high", textures: "hd", skySize: 32, stars: 14000, bhSteps: 240, planetSegments: 128, galaxyScale: 1, veils: 5, dust: 700, maxDpr: 1.75, msaa: 4, chromatic: true, mistSteps: 8 },
  medium: { tier: "medium", textures: "hd", skySize: 32, stars: 10000, bhSteps: 170, planetSegments: 96, galaxyScale: 0.6, veils: 4, dust: 450, maxDpr: 1.5, msaa: 2, chromatic: true, mistSteps: 6 },
  low: { tier: "low", textures: "sd", skySize: 32, stars: 6500, bhSteps: 110, planetSegments: 64, galaxyScale: 0.35, veils: 3, dust: 200, maxDpr: 1.25, msaa: 0, chromatic: false, mistSteps: 4 },
};

/** Heuristic device tier: small/touch screens and low core / memory counts get lighter scenes. */
export function detectQuality(): QualitySettings {
  if (typeof window === "undefined") return presets.medium;
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (width < 768 || cores <= 4 || memory <= 3) return presets.low;
  if (width < 1200 || coarse || cores <= 6 || memory <= 4) return presets.medium;
  return presets.high;
}

export function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    const ok = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
