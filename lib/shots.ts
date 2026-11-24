import * as THREE from "three";
import type { PlanetId } from "@/types";
import { planetById } from "@/data/planets";
import { framingRadius, planetPosition } from "./orbits";

/**
 * Camera choreography for the whole page. Each DOM anchor (section or
 * sub-section) owns a "shot". While a section is being read the shot holds;
 * in the gap between sections the camera flies to the next shot.
 */
export type ShotKey =
  | { kind: "hero" }
  | { kind: "system" }
  | { kind: "planet"; planet: PlanetId; side: 1 | -1; swing: number }
  | { kind: "bh-medium" }
  | { kind: "bh-close" }
  | { kind: "outro" };

export const ANCHOR_DEFS: { id: string; shot: ShotKey }[] = [
  { id: "home", shot: { kind: "hero" } },
  { id: "solar-system", shot: { kind: "system" } },
  { id: "about", shot: { kind: "planet", planet: "mercury", side: 1, swing: 1.2 } },
  { id: "skills", shot: { kind: "planet", planet: "venus", side: 1, swing: 1.2 } },
  { id: "career", shot: { kind: "planet", planet: "earth", side: 1, swing: 1.2 } },
  { id: "internships", shot: { kind: "planet", planet: "mars", side: 1, swing: 1.2 } },
  { id: "projects", shot: { kind: "planet", planet: "jupiter", side: 1, swing: 1.2 } },
  { id: "achievements", shot: { kind: "planet", planet: "saturn", side: 1, swing: 1.2 } },
  { id: "resume", shot: { kind: "planet", planet: "uranus", side: 1, swing: 1.2 } },
  { id: "contact", shot: { kind: "planet", planet: "neptune", side: 1, swing: 1.2 } },
  { id: "site-footer", shot: { kind: "outro" } },
];

export interface Anchor {
  id: string;
  start: number;
  shot: ShotKey;
}

/** Measured scroll positions; refreshed on resize / layout changes. */
export const anchors: Anchor[] = [];

export function measureAnchors() {
  if (typeof window === "undefined") return;
  const vh = window.innerHeight;
  const max = Math.max(0, document.documentElement.scrollHeight - vh);
  const list: Anchor[] = [];
  for (const def of ANCHOR_DEFS) {
    const el = document.getElementById(def.id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top + window.scrollY;
    let start = def.id === "home" ? 0 : Math.max(0, top - vh * 0.35);
    if (def.id === "site-footer") start = Math.min(max, Math.max(start, max - vh * 0.2));
    if (list.length && start <= list[list.length - 1].start) start = list[list.length - 1].start + 1;
    list.push({ id: def.id, start: Math.min(start, max), shot: def.shot });
  }
  anchors.length = 0;
  anchors.push(...list);
}

/** Where along the anchor list the page is: from-index, to-index and eased blend. */
export function trackAt(scrollY: number, vh: number) {
  if (anchors.length === 0) return { from: 0, to: 0, t: 0 };
  if (scrollY <= anchors[0].start) return { from: 0, to: 0, t: 0 };
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i].start;
    const b = anchors[i + 1].start;
    if (scrollY < b) {
      // long, gentle flights: up to 1.5 screens of scrolling, never more than 80% of the gap
      const len = Math.max(1, Math.min(vh * 1.5, (b - a) * 0.8));
      const t = THREE.MathUtils.clamp((scrollY - (b - len)) / len, 0, 1);
      return { from: i, to: i + 1, t: t * t * t * (t * (t * 6 - 15) + 10) };
    }
  }
  const last = anchors.length - 1;
  return { from: last, to: last, t: 0 };
}

const UP = new THREE.Vector3(0, 1, 0);
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const tmpC = new THREE.Vector3();
const tmpD = new THREE.Vector3();

export interface Pose {
  pos: THREE.Vector3;
  target: THREE.Vector3;
}

export function makePose(): Pose {
  return { pos: new THREE.Vector3(), target: new THREE.Vector3() };
}

/** Vertical field of view of the scene camera (UniverseCanvas). */
export const CAMERA_FOV = 42;
const TAN_HALF = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));

/**
 * Three-quarter-lit planet portrait framed by screen size, not world size: every
 * planet fills the same share of the screen and sits clear of the text column.
 * side = 1 puts the planet on the right, -1 on the left (used beside the info panel).
 */
export function planetPose(id: PlanetId, swing: number, side: number, aspect: number, time: number, out: Pose) {
  const p = planetById[id];
  const R = framingRadius(p);
  const wide = aspect > 1.05;
  // planet radius in NDC (vertical) and where its centre sits on screen
  const rN = wide ? Math.min(0.48, 0.27 * aspect) : 0.3;
  const cx = wide ? side * 0.58 : 0;
  const cy = wide ? 0.07 : 0.5;

  const P = planetPosition(p, time, tmpA);
  const toLight = tmpB.copy(P).multiplyScalar(-1).normalize();
  const dir = tmpC.copy(toLight).applyAxisAngle(UP, swing);
  dir.y += p.visual.ring ? 0.32 : 0.14;
  dir.normalize();
  const dist = R / Math.sin(Math.atan(rN * TAN_HALF));
  out.pos.copy(P).addScaledVector(dir, dist);

  // aim beside the planet so it lands at (cx, cy) on screen
  const fwd = tmpB.copy(P).sub(out.pos).normalize();
  const right = tmpC.crossVectors(fwd, UP).normalize();
  const camUp = tmpD.crossVectors(right, fwd).normalize();
  out.target.copy(P)
    .addScaledVector(right, -cx * TAN_HALF * aspect * dist)
    .addScaledVector(camUp, -cy * TAN_HALF * dist);
  return out;
}

/**
 * Blend two poses along a curved, cylindrical path around the black hole instead
 * of a straight line: no cutting through the centre, no sudden swings.
 */
export function blendPose(a: Pose, b: Pose, t: number, out: Pose) {
  cylLerp(a.pos, b.pos, t, out.pos);
  cylLerp(a.target, b.target, t, out.target);
  return out;
}

function cylLerp(a: THREE.Vector3, b: THREE.Vector3, t: number, out: THREE.Vector3) {
  const ha = Math.hypot(a.x, a.z);
  const hb = Math.hypot(b.x, b.z);
  if (ha < 1 || hb < 1) return out.lerpVectors(a, b, t);
  const azA = Math.atan2(a.z, a.x);
  let dAz = Math.atan2(b.z, b.x) - azA;
  dAz = Math.atan2(Math.sin(dAz), Math.cos(dAz));
  const az = azA + dAz * t;
  const h = ha + (hb - ha) * t;
  return out.set(Math.cos(az) * h, a.y + (b.y - a.y) * t, Math.sin(az) * h);
}

export function shotPose(shot: ShotKey, aspect: number, time: number, out: Pose): Pose {
  const wide = aspect > 1.05;
  switch (shot.kind) {
    case "hero": {
      // azimuth chosen where no inner planet sits between the camera and the headline
      const d = tmpA.set(Math.cos(4.72), 0.075, Math.sin(4.72)).normalize();
      out.pos.copy(d).multiplyScalar(wide ? 128 : 240);
      const right = tmpB.crossVectors(tmpC.copy(out.pos).multiplyScalar(-1).normalize(), UP).normalize();
      out.target.set(0, 0, 0);
      if (wide) out.target.addScaledVector(right, -33);
      else out.target.addScaledVector(UP, -42);
      return out;
    }
    case "system":
      if (wide) {
        out.pos.set(40, 470, 560);
        out.target.set(-70, -40, 0);
      } else {
        out.pos.set(0, 1250, 380);
        out.target.set(0, 0, 60);
      }
      return out;
    case "planet":
      return planetPose(shot.planet, shot.swing, shot.side, aspect, time, out);
    case "bh-medium": {
      const d = tmpA.set(-0.88, 0.2, -0.42).normalize();
      out.pos.copy(d).multiplyScalar(wide ? 95 : 150);
      const right = tmpB.crossVectors(tmpC.copy(out.pos).multiplyScalar(-1).normalize(), UP).normalize();
      out.target.set(0, 0, 0);
      if (wide) out.target.addScaledVector(right, 26);
      else out.target.addScaledVector(UP, -30);
      return out;
    }
    case "bh-close": {
      const d = tmpA.set(0.52, 0.09, 0.85).normalize();
      out.pos.copy(d).multiplyScalar(wide ? 54 : 78);
      const right = tmpB.crossVectors(tmpC.copy(out.pos).multiplyScalar(-1).normalize(), UP).normalize();
      out.target.set(0, 0, 0);
      if (wide) out.target.addScaledVector(right, -24).addScaledVector(UP, -6);
      else out.target.addScaledVector(UP, -20);
      return out;
    }
    case "outro":
    default:
      out.pos.set(wide ? 330 : 420, wide ? 150 : 260, wide ? -470 : -640);
      out.target.set(0, -15, 0);
      return out;
  }
}
