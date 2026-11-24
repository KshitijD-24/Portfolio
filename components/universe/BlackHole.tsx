"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { bhFragment, bhVertex } from "@/lib/shaders/blackhole";
import { BH_BOUND, BH_DISK_IN, BH_DISK_OUT, BH_SCALE, BH_WORLD_BOUND, sceneState } from "@/lib/orbits";
import { profile } from "@/data/portfolio";
import { universeStore } from "@/lib/universe-store";

interface Props {
  sky: THREE.Texture;
  steps: number;
  animate: boolean;
}

/** The centre of the system — and of the portfolio: a lensed, glowing black hole. */
export function BlackHole({ sky, steps, animate }: Props) {
  const uniforms = useMemo(
    () => ({
      uSky: { value: sky },
      uTime: { value: 0 },
      uCenter: { value: new THREE.Vector3(0, 0, 0) },
      uScale: { value: BH_SCALE },
      uBound: { value: BH_BOUND },
      uDiskIn: { value: BH_DISK_IN },
      uDiskOut: { value: BH_DISK_OUT },
      uIntensity: { value: 1.25 },
      uSteps: { value: steps },
      uCollapse: { value: 0 },
    }),
    [sky, steps],
  );

  const meshRef = useRef<THREE.Mesh>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, size }, d) => {
    sceneState.bhFrames += 1;
    const c = sceneState.collapse;
    if (animate || c > 0) uniforms.uTime.value += d;
    sceneState.bhPulse = Math.max(0, sceneState.bhPulse - d * 1.4);

    // the easter egg: the hole gains mass and swells until it engulfs the camera
    const grow = 1 + 14 * c * c * c;
    uniforms.uScale.value = BH_SCALE * grow;
    meshRef.current?.scale.setScalar(grow);
    uniforms.uCollapse.value = c;
    // fewer march steps once the hole fills the screen keeps the finale smooth on any GPU
    uniforms.uSteps.value = Math.round(steps * (1 - 0.55 * c));
    const flare = 1 + 1.6 * Math.sin(Math.PI * Math.min(c * 1.25, 1));
    uniforms.uIntensity.value = 1.3 * (1 + sceneState.bhPulse * 0.55) * flare * (1 - THREE.MathUtils.smoothstep(c, 0.82, 1));

    // where the black hole is on screen, so clicks through the page can reach it
    tmp.set(0, 0, 0).project(camera);
    const dist = camera.position.length();
    const fov = (camera as THREE.PerspectiveCamera).fov ?? 42;
    const r = ((BH_SCALE * 5.5) / Math.max(dist * Math.tan(THREE.MathUtils.degToRad(fov / 2)), 1e-3)) * (size.height / 2);
    const s = sceneState.bhScreen;
    s.x = ((tmp.x + 1) / 2) * size.width;
    s.y = ((1 - tmp.y) / 2) * size.height;
    s.r = Math.min(r, size.height * 0.35);
    s.visible = tmp.z < 1 && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1;
  });

  return (
    <group>
      <mesh ref={meshRef} renderOrder={10}>
        <sphereGeometry args={[BH_WORLD_BOUND, 64, 32]} />
        <shaderMaterial
          vertexShader={bhVertex}
          fragmentShader={bhFragment}
          uniforms={uniforms}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.CustomBlending}
          blendSrc={THREE.OneFactor}
          blendDst={THREE.OneMinusSrcAlphaFactor}
        />
      </mesh>
      <BHLabels />
    </group>
  );
}

type LabelView = "system" | "none";

function BHLabels() {
  const [view, setView] = useState<LabelView>("none");
  useFrame(() => {
    const selected = universeStore.getState().selectedPlanet !== null;
    const next: LabelView =
      sceneState.systemWeight > 0.85 && !selected ? "system" : "none";
    if (next !== view) setView(next);
  });

  if (view === "system")
    return (
      <Html position={[0, -48, 0]} center zIndexRange={[15, 0]} style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap text-center [text-shadow:0_2px_12px_#000]">
          <p className="font-display text-[0.6rem] tracking-[0.45em] text-orange">MY WORLD</p>
          <p className="mt-1 font-display text-sm tracking-[0.2em] text-white">{profile.name.toUpperCase()}</p>
        </div>
      </Html>
    );

  return null;
}
