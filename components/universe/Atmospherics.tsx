"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { mulberry32, srgb } from "@/lib/three-utils";
import { dustFragment, dustVertex, veilFragment, veilVertex } from "@/lib/shaders/space";

/** Large, faint nebula veils placed inside the system so the camera travels through colour and depth. */
const VEILS = [
  { position: [-260, 40, -320], scale: 520, a: "#0b1030", b: "#3a1c6e", opacity: 0.32, seed: 1.3 },
  { position: [320, -30, -180], scale: 460, a: "#0a1236", b: "#1f3f9a", opacity: 0.26, seed: 4.7 },
  { position: [80, 90, 360], scale: 560, a: "#120a2a", b: "#5a1f62", opacity: 0.22, seed: 9.1 },
  { position: [-380, -60, 220], scale: 480, a: "#08102a", b: "#2b2d7c", opacity: 0.24, seed: 2.2 },
  { position: [180, 140, -560], scale: 700, a: "#100a26", b: "#6b2b4f", opacity: 0.2, seed: 6.6 },
] as const;

function Veil({ v, animate }: { v: (typeof VEILS)[number]; animate: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uColorA: { value: srgb(v.a) }, uColorB: { value: srgb(v.b) }, uOpacity: { value: v.opacity }, uSeed: { value: v.seed } }),
    [v],
  );
  useFrame(({ camera }, d) => {
    if (animate) uniforms.uTime.value += d;
    ref.current?.quaternion.copy(camera.quaternion);
  });
  return (
    <mesh ref={ref} position={v.position as unknown as THREE.Vector3Tuple} scale={v.scale} renderOrder={-1}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial vertexShader={veilVertex} fragmentShader={veilFragment} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

export function Veils({ count, animate }: { count: number; animate: boolean }) {
  return (
    <>
      {VEILS.slice(0, count).map((v) => (
        <Veil key={v.seed} v={v} animate={animate} />
      ))}
    </>
  );
}

export function Dust({ count, animate }: { count: number; animate: boolean }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const { positions, sizes, phases } = useMemo(() => {
    const rand = mulberry32(31);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 40 + Math.pow(rand(), 0.7) * 380;
      const a = rand() * Math.PI * 2;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = (rand() - 0.5) * 70;
      positions[i * 3 + 2] = Math.sin(a) * r;
      sizes[i] = 1 + rand() * 3;
      phases[i] = rand();
    }
    return { positions, sizes, phases };
  }, [count]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 } }), []);
  uniforms.uPixelRatio.value = dpr;
  useFrame((_, d) => {
    if (animate) uniforms.uTime.value += d;
  });
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial vertexShader={dustVertex} fragmentShader={dustFragment} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}
