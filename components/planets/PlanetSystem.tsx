"use client";

import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { planets } from "@/data/planets";
import { useUniverse } from "@/lib/universe-store";
import { sceneState } from "@/lib/orbits";
import { Planet } from "./Planet";

/** Faint orbit traces — only surface in the solar-system overview, invisible elsewhere. */
function OrbitTraces() {
  const lines = useMemo(
    () =>
      planets.map((p) => {
        const seg = 256;
        const pts = new Float32Array((seg + 1) * 3);
        for (let i = 0; i <= seg; i++) {
          const a = (i / seg) * Math.PI * 2;
          const r = p.visual.orbitRadius;
          pts[i * 3] = Math.cos(a) * r;
          pts[i * 3 + 1] = Math.sin(a) * r * Math.sin(p.visual.incline);
          pts[i * 3 + 2] = Math.sin(a) * r;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
        const mat = new THREE.LineBasicMaterial({ color: new THREE.Color("#fca311"), transparent: true, opacity: 0, depthWrite: false });
        return { id: p.id, line: new THREE.Line(geo, mat) };
      }),
    [],
  );
  useEffect(
    () => () =>
      lines.forEach(({ line }) => {
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      }),
    [lines],
  );
  const hovered = useUniverse((s) => s.hoveredPlanet);
  const selected = useUniverse((s) => s.selectedPlanet);
  useFrame(() => {
    const w = sceneState.systemWeight;
    for (const { id, line } of lines) {
      const mat = line.material as THREE.LineBasicMaterial;
      const hl = id === hovered || id === selected ? 0.35 : 0;
      mat.opacity = w * (0.14 + hl);
      line.visible = mat.opacity > 0.005;
    }
  });
  return (
    <>
      {lines.map(({ id, line }) => (
        <primitive key={id} object={line} />
      ))}
    </>
  );
}

export function PlanetSystem({ tier, segments, animate }: { tier: "hd" | "sd"; segments: number; animate: boolean }) {
  const hovered = useUniverse((s) => s.hoveredPlanet);
  const selected = useUniverse((s) => s.selectedPlanet);
  return (
    <group>
      <OrbitTraces />
      {planets.map((p) => (
        <Suspense key={p.id} fallback={null}>
          <Planet planet={p} tier={tier} segments={segments} animate={animate} hovered={hovered === p.id} selected={selected === p.id} />
        </Suspense>
      ))}
    </group>
  );
}
