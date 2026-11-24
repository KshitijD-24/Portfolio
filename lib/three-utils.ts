import * as THREE from "three";

export { mulberry32 } from "./random";

/** Hex → display-referred (sRGB) RGB triple, for additive shaders that skip colour management. */
export function srgb(hex: string): THREE.Vector3 {
  const c = new THREE.Color();
  c.setHex(parseInt(hex.replace("#", ""), 16), THREE.LinearSRGBColorSpace);
  return new THREE.Vector3(c.r, c.g, c.b);
}

/** Hex → linear colour, for shaders that include <colorspace_fragment>. */
export function linear(hex: string): THREE.Color {
  return new THREE.Color(hex);
}

export const ORANGE = "#fca311";

/** Highlighted (personal) solar system location in world space. */
export const HOME_SYSTEM: [number, number, number] = [0, 0, 0];
