"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { Galaxy as GalaxyData } from "@/types";
import { mulberry32, srgb } from "@/lib/three-utils";
import { galaxyFragment, galaxyVertex } from "@/lib/shaders/space";
import { sceneState } from "@/lib/orbits";
import { universeStore } from "@/lib/universe-store";

interface Props {
  galaxy: GalaxyData;
  countScale: number;
  animate: boolean;
  hovered: boolean;
}

/** A distant spiral galaxy: warm bulge, blue-white arms, dust lanes left dark. */
export function Galaxy({ galaxy, countScale, animate, hovered }: Props) {
  const dpr = useThree((s) => s.viewport.dpr);
  const count = Math.max(2500, Math.floor(galaxy.count * countScale));
  const hoverV = useRef(0);

  const { positions, colors, sizes } = useMemo(() => {
    const rand = mulberry32(galaxy.id.length * 1000 + galaxy.arms * 17);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const core = srgb(galaxy.insideColor);
    const arm = srgb(galaxy.outsideColor);
    const tmp = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const bulge = i < count * 0.18;
      const r = bulge ? Math.pow(rand(), 2.2) * galaxy.radius * 0.22 : Math.pow(rand(), 1.3) * galaxy.radius;
      const branch = ((i % galaxy.arms) / galaxy.arms) * Math.PI * 2;
      const spin = r * galaxy.spin * (4 / galaxy.radius);
      const rnd = () => Math.pow(rand(), 2.6) * (rand() < 0.5 ? 1 : -1) * galaxy.randomness * (r * 0.5 + 2);
      positions[i * 3] = Math.cos(branch + spin) * r + rnd();
      positions[i * 3 + 1] = rnd() * (bulge ? 0.9 : 0.18);
      positions[i * 3 + 2] = Math.sin(branch + spin) * r + rnd();
      const k = Math.min(1, r / galaxy.radius);
      tmp.copy(core).lerp(arm, Math.pow(k, 0.6));
      const lum = bulge ? 1.6 : 0.55 + (1 - k) * 0.6;
      colors.set([tmp.x * lum, tmp.y * lum, tmp.z * lum], i * 3);
      sizes[i] = (bulge ? 14 : 8) + rand() * 9;
    }
    return { positions, colors, sizes };
  }, [galaxy, count]);

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 }, uRadius: { value: galaxy.radius }, uHover: { value: 0 }, uOpacity: { value: 0.32 } }),
    [galaxy.radius],
  );
  uniforms.uPixelRatio.value = dpr;

  useFrame((_, d) => {
    if (animate) uniforms.uTime.value += d;
    hoverV.current = THREE.MathUtils.damp(hoverV.current, hovered ? 1 : 0, 6, d);
    uniforms.uHover.value = hoverV.current;
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    if (!sceneState.galaxiesInteractive) return;
    e.stopPropagation();
    universeStore.setState({ hoveredGalaxy: galaxy.id });
    document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    if (universeStore.getState().hoveredGalaxy === galaxy.id) universeStore.setState({ hoveredGalaxy: null });
    document.body.style.cursor = "";
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (!sceneState.galaxiesInteractive) return;
    e.stopPropagation();
    universeStore.setState({ selectedGalaxy: galaxy.id });
  };

  return (
    <group position={galaxy.position} rotation={galaxy.rotation}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        </bufferGeometry>
        <shaderMaterial vertexShader={galaxyVertex} fragmentShader={galaxyFragment} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <mesh onPointerOver={onOver} onPointerOut={onOut} onClick={onClick} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[galaxy.radius * 0.85, 24]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      {hovered && (
        <Html center position={[0, galaxy.radius * 0.45, 0]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-white/10 bg-black/50 px-4 py-2 font-display text-[0.68rem] tracking-[0.25em] text-white backdrop-blur-md">
            {galaxy.name.toUpperCase()}
            <span className="ml-2 text-orange">· CLICK</span>
          </div>
        </Html>
      )}
    </group>
  );
}
