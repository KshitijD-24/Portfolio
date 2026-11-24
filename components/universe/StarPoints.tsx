"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { mulberry32 } from "@/lib/three-utils";
import { sceneState } from "@/lib/orbits";

const vertex = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
attribute float aPhase;
attribute float aRate;
attribute float aFlare;
attribute vec3 aColor;
uniform float uTime;
uniform float uPixelRatio;
uniform float uFade;
varying vec3 vColor;
varying float vAlpha;
void main(){
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

  // gentle, slow shimmer (never fully off)
  float shimmer = 0.85 + 0.15 * sin(uTime * aRate + aPhase * 6.2831);

  // occasional "shine": a brief, soft flare once per cycle for a subset of stars
  float cycle = fract(uTime / (8.0 + aPhase * 16.0) + aPhase);
  // a quick, sharp twinkle: rises and falls within about half a second
  float flare = aFlare * exp(-pow((cycle - 0.5) * 40.0, 2.0)) * (0.75 + 0.25 * sin(uTime * 23.0 + aPhase * 40.0));

  vAlpha = clamp(aAlpha * shimmer + flare * 0.6, 0.0, 1.0) * uFade;
  vColor = aColor;
  // size in pixels, independent of distance — stars read as pinpricks far behind the content
  gl_PointSize = (aSize * (1.0 + flare * 0.9)) * uPixelRatio;
}
`;

const fragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  // round star: crisp core with a soft edge
  float core = 1.0 - smoothstep(0.35, 1.0, d);
  gl_FragColor = vec4(vColor * core * vAlpha, core * vAlpha);
}
`;

/**
 * A pitch-black sky full of distant stars (rendered at "infinity": the layer
 * follows the camera, so stars never parallax against the content).
 * Base opacity 0.5–0.7; every star shimmers softly and roughly one in four
 * occasionally flares, then settles back.
 */
export function StarPoints({ count, animate }: { count: number; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const dpr = useThree((s) => s.viewport.dpr);

  const attrs = useMemo(() => {
    const rand = mulberry32(2024);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const phases = new Float32Array(count);
    const rates = new Float32Array(count);
    const flares = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const z = rand() * 2 - 1;
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(1 - z * z);
      positions.set([r * Math.cos(a) * 3000, z * 3000, r * Math.sin(a) * 3000], i * 3);
      // mostly small, a few larger — like the reference field
      const m = Math.pow(rand(), 3.2);
      sizes[i] = 1.1 + m * 2.6;
      alphas[i] = 0.3 + rand() * 0.16; // dim: the stars stay behind the content
      phases[i] = rand();
      rates[i] = 0.4 + rand() * 1.2;
      flares[i] = rand() < 0.18 ? 1 : 0;
      // near-white with the faintest temperature variation
      const t = rand();
      const c = t < 0.12 ? [1.0, 0.94, 0.86] : t > 0.9 ? [0.9, 0.94, 1.0] : [1, 1, 1];
      colors.set(c, i * 3);
    }
    return { positions, sizes, alphas, phases, rates, flares, colors };
  }, [count]);

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 }, uFade: { value: 1 } }), []);
  uniforms.uPixelRatio.value = dpr;

  useFrame(({ camera }, delta) => {
    if (animate) uniforms.uTime.value += delta;
    uniforms.uFade.value = 1 - THREE.MathUtils.smoothstep(sceneState.collapse, 0.35, 0.9);
    group.current?.position.copy(camera.position);
  });

  return (
    <group ref={group}>
      <points frustumCulled={false} renderOrder={-2}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[attrs.positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[attrs.sizes, 1]} />
          <bufferAttribute attach="attributes-aAlpha" args={[attrs.alphas, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[attrs.phases, 1]} />
          <bufferAttribute attach="attributes-aRate" args={[attrs.rates, 1]} />
          <bufferAttribute attach="attributes-aFlare" args={[attrs.flares, 1]} />
          <bufferAttribute attach="attributes-aColor" args={[attrs.colors, 3]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.CustomBlending}
          blendSrc={THREE.OneFactor}
          blendDst={THREE.OneMinusSrcAlphaFactor}
        />
      </points>
    </group>
  );
}
