"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { anchors, blendPose, makePose, measureAnchors, planetPose, shotPose, trackAt } from "@/lib/shots";
import { BH_WORLD_BOUND, orbitClock, sceneState } from "@/lib/orbits";
import { universeStore } from "@/lib/universe-store";
import type { PlanetId } from "@/types";

/**
 * Drives the single camera through the whole page:
 * scroll position → anchor shots → damped cinematic flight (with an arcing lift
 * between shots so it never ploughs through the black hole), plus a planet
 * close-up override when a planet is selected in the solar-system section.
 */
export function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const a = useMemo(makePose, []);
  const b = useMemo(makePose, []);
  const focus = useMemo(makePose, []);
  const focusA = useMemo(makePose, []);
  const focusB = useMemo(makePose, []);
  // planet-to-planet glide when using prev/next in the info panel
  const focusFrom = useRef<PlanetId | null>(null);
  const focusTo = useRef<PlanetId | null>(null);
  const focusP = useRef(1);
  const look = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => ({ pos: new THREE.Vector3(), target: new THREE.Vector3() }), []);
  const past = useMemo(() => ({ pos: new THREE.Vector3(), target: new THREE.Vector3() }), []);
  const pointer = useRef({ x: 0, y: 0 });
  const focusW = useRef(0);
  const first = useRef(true);
  const lastAnchor = useRef("");
  const prevTime = useRef(0);

  useEffect(() => {
    const measure = () => measureAnchors();
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame(({ clock }, rawDelta) => {
    if (sceneState.singularityFocus) {
      shotPose({ kind: "bh-medium" }, size.width / Math.max(1, size.height), orbitClock.t, desired);
      camera.position.lerp(desired.pos, 1 - Math.exp(-Math.min(rawDelta, 0.1) * 3));
      look.lerp(desired.target, 1 - Math.exp(-Math.min(rawDelta, 0.1) * 3));
      camera.lookAt(look);
      return;
    }
    // Keep the real black hole fixed under the DOM fragments while it swallows them.
    if (sceneState.collapse > 0 || !anchors.length) return;
    const delta = Math.min(rawDelta, 0.1);
    const aspect = size.width / Math.max(1, size.height);
    const vh = size.height;
    const tr = trackAt(window.scrollY, vh);
    let t = tr.t;
    if (reducedMotion) t = t < 0.5 ? 0 : 1;
    const from = anchors[tr.from];
    const to = anchors[tr.to];
    const time = orbitClock.t;

    // blended shot pose at a given orbit time (same scroll position)
    const compose = (tm: number, out: { pos: THREE.Vector3; target: THREE.Vector3 }) => {
      shotPose(from.shot, aspect, tm, a);
      shotPose(to.shot, aspect, tm, b);
      blendPose(a, b, t, out);
      if (t > 0 && t < 1) {
        // a soft rise mid-flight gives a calm overview instead of a skim past planets
        out.pos.y += Math.sin(Math.PI * t) * Math.min(a.pos.distanceTo(b.pos) * 0.07, 36);
        const minR = BH_WORLD_BOUND * 0.95;
        const r = out.pos.length();
        if (r < minR) out.pos.multiplyScalar(minR / r);
      }
    };
    compose(time, desired);

    // which anchor "owns" the screen right now
    const held = t < 0.5 ? from : to;
    const heroW = (from.shot.kind === "hero" ? 1 - t : 0) + (to.shot.kind === "hero" ? t : 0);
    const sysW = (from.shot.kind === "system" ? 1 - t : 0) + (to.shot.kind === "system" ? t : 0);
    sceneState.heroWeight = heroW;
    sceneState.systemWeight = sysW;
    sceneState.planetsInteractive = sysW > 0.9;
    sceneState.galaxiesInteractive = heroW > 0.9;
    sceneState.activeAnchor = held.id;

    if (held.id !== lastAnchor.current) {
      lastAnchor.current = held.id;
      const s = universeStore.getState();
      if (held.shot.kind !== "system" && s.selectedPlanet) universeStore.setState({ selectedPlanet: null, hoveredPlanet: null });
      if (held.shot.kind !== "hero" && (s.selectedGalaxy || s.hoveredGalaxy)) universeStore.setState({ selectedGalaxy: null, hoveredGalaxy: null });
    }

    // planet close-up from the solar-system section
    const selected = universeStore.getState().selectedPlanet;
    const wantFocus = selected && sysW > 0.9 ? 1 : 0;
    focusW.current = reducedMotion ? wantFocus : THREE.MathUtils.damp(focusW.current, wantFocus, 1.1, delta);
    sceneState.focusWeight = focusW.current;
    if (selected && selected !== focusTo.current) {
      if (focusTo.current && focusW.current > 0.05 && !reducedMotion) {
        focusFrom.current = focusTo.current;
        focusP.current = 0;
      } else {
        focusFrom.current = selected;
        focusP.current = 1;
      }
      focusTo.current = selected;
    }
    if (!selected && focusW.current < 0.002) focusTo.current = null;
    if (focusP.current < 1) focusP.current = Math.min(1, focusP.current + delta / 3.2);
    const fp = focusP.current;
    const fe = fp * fp * fp * (fp * (fp * 6 - 15) + 10);

    const applyFocus = (tm: number, out: { pos: THREE.Vector3; target: THREE.Vector3 }) => {
      const to = focusTo.current;
      if (!to || focusW.current <= 0.001) return;
      planetPose(to, 1.2, -1, aspect, tm, focusB); // planet left, info panel right
      if (fe < 1 && focusFrom.current && focusFrom.current !== to) {
        planetPose(focusFrom.current, 1.2, -1, aspect, tm, focusA);
        blendPose(focusA, focusB, fe, focus);
        // rise gently between planets for a calm, sweeping reveal
        focus.pos.y += Math.sin(Math.PI * fe) * Math.min(focusA.pos.distanceTo(focusB.pos) * 0.18, 70);
      } else {
        focus.pos.copy(focusB.pos);
        focus.target.copy(focusB.target);
      }
      out.pos.lerp(focus.pos, focusW.current);
      out.target.lerp(focus.target, focusW.current);
    };
    applyFocus(time, desired);

    // the same shot one orbit-step earlier: the difference is pure orbital motion,
    // which the camera follows exactly so moving planets never drift out of frame
    const orbitDt = time - prevTime.current;
    prevTime.current = time;
    if (orbitDt > 0 && orbitDt < 0.2 && !first.current) {
      compose(time - orbitDt, past);
      applyFocus(time - orbitDt, past);
      camera.position.add(past.pos.subVectors(desired.pos, past.pos));
      look.add(past.target.subVectors(desired.target, past.target));
    }

    if (!reducedMotion) {
      const s = 1.6 * heroW + 0.3;
      desired.pos.x += pointer.current.x * s;
      desired.pos.y -= pointer.current.y * s * 0.6;
    }

    if (first.current || reducedMotion) {
      camera.position.copy(desired.pos);
      look.copy(desired.target);
      first.current = false;
    } else {
      // soft, cinematic follow: absorbs scroll-wheel steps so nothing snaps
      camera.position.lerp(desired.pos, 1 - Math.exp(-delta * 1.5));
      look.lerp(desired.target, 1 - Math.exp(-delta * 1.8));
    }
    camera.lookAt(look);
  });

  return null;
}
