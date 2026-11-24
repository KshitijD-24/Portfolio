"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import type { Planet as PlanetData } from "@/types";
import { linear, srgb } from "@/lib/three-utils";
import { atmosphereFragment, cloudFragment, planetFragment, planetVertex, ringFragment, ringVertex } from "@/lib/shaders/planet";
import { orbitClock, planetPosition, sceneState } from "@/lib/orbits";
import { planetWorldPositions, universeStore } from "@/lib/universe-store";

export const LIGHT_POS = new THREE.Vector3(0, 0, 0);
export const LIGHT_COLOR = new THREE.Color(1.0, 0.92, 0.82).multiplyScalar(1.3);
const AMBIENT = new THREE.Color(0.01, 0.01, 0.012);
const ATMO_SCALE = 1.045;
const BLANK = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
BLANK.needsUpdate = true;

interface Props {
  planet: PlanetData;
  tier: "hd" | "sd";
  segments: number;
  animate: boolean;
  hovered: boolean;
  selected: boolean;
}

function texPath(tier: string, name: string, ext = "webp") {
  return `/textures/${tier}/${name}.${ext}`;
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

/** A photographic planet: albedo + optional night lights, clouds, atmosphere, and rings. */
export function Planet({ planet, tier, segments, animate, hovered, selected }: Props) {
  const v = planet.visual;
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);

  const urls = useMemo(() => {
    const list: Record<string, string> = { map: texPath(tier, v.texture) };
    if (v.night) list.night = texPath(tier, v.night);
    if (v.roughClouds) list.rough = texPath(tier, v.roughClouds);
    if (v.ring) list.ring = texPath(tier, v.ring.texture, "png");
    return list;
  }, [tier, v]);

  const tex = useTexture(urls, (loaded) => {
    const arr = Array.isArray(loaded) ? loaded : Object.values(loaded as Record<string, THREE.Texture>);
    const aniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    for (const t of arr) {
      t.anisotropy = aniso;
      t.colorSpace = THREE.SRGBColorSpace;
    }
  }) as Record<string, THREE.Texture>;
  // the packed roughness/cloud map is data, not colour
  if (tex.rough && tex.rough.colorSpace !== THREE.NoColorSpace) {
    tex.rough.colorSpace = THREE.NoColorSpace;
    tex.rough.needsUpdate = true;
  }

  const orbitRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const hitRef = useRef<THREE.Mesh>(null);
  const hover = useRef(0);
  const world = useMemo(() => new THREE.Vector3(), []);
  const ringNormal = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  const atmo = v.atmosphere;
  const surface = useMemo(
    () => ({
      uMap: { value: tex.map },
      uNight: { value: tex.night ?? BLANK },
      uRough: { value: tex.rough ?? BLANK },
      uRingMap: { value: tex.ring ?? BLANK },
      uHasNight: { value: tex.night ? 1 : 0 },
      uHasRough: { value: tex.rough ? 1 : 0 },
      uHasRing: { value: tex.ring ? 1 : 0 },
      uLightPos: { value: LIGHT_POS },
      uLightColor: { value: LIGHT_COLOR },
      uAtmo: { value: linear(atmo?.color ?? "#000000") },
      uAtmoStrength: { value: atmo?.strength ?? 0 },
      uAmbient: { value: AMBIENT },
      uHover: { value: 0 },
      uCenter: { value: world },
      uRingNormal: { value: ringNormal },
      uRingIn: { value: v.ring ? v.radius * v.ring.inner : 0 },
      uRingOut: { value: v.ring ? v.radius * v.ring.outer : 0 },
    }),
    [tex, atmo, v, world, ringNormal],
  );

  const cloudUniforms = useMemo(
    () => ({ uClouds: { value: tex.rough ?? BLANK }, uLightPos: { value: LIGHT_POS }, uLightColor: { value: LIGHT_COLOR } }),
    [tex.rough],
  );
  const atmoUniforms = useMemo(
    () => ({
      uColor: { value: srgb(atmo?.color ?? "#000000") },
      uLightPos: { value: LIGHT_POS },
      uCenter: { value: world },
      uStrength: { value: (atmo?.strength ?? 0) * 1.1 },
      uLimb: { value: Math.sqrt(1 - 1 / (ATMO_SCALE * ATMO_SCALE)) },
    }),
    [atmo, world],
  );
  const ringUniforms = useMemo(
    () =>
      v.ring
        ? {
            uRingMap: { value: tex.ring },
            uInner: { value: v.radius * v.ring.inner },
            uOuter: { value: v.radius * v.ring.outer },
            uLightPos: { value: LIGHT_POS },
            uLightColor: { value: LIGHT_COLOR },
            uCenter: { value: world },
            uPlanetR: { value: v.radius },
            uNormal: { value: ringNormal },
          }
        : null,
    [v, tex.ring, world, ringNormal],
  );
  useFrame((_, delta) => {
    if (animate) {
      if (bodyRef.current) bodyRef.current.rotation.y += delta * v.rotationSpeed;
      if (cloudRef.current) cloudRef.current.rotation.y += delta * v.rotationSpeed * 1.25;
    }
    planetPosition(planet, orbitClock.t, world);
    // easter egg: spiral into the black hole, inner planets first, stretching away to nothing
    let swallow = 0;
    if (sceneState.collapse > 0) {
      const k = THREE.MathUtils.clamp((sceneState.collapse - 0.3 * (v.orbitRadius / 310)) / 0.6, 0, 1);
      swallow = k * k;
      world.applyAxisAngle(Y_AXIS, swallow * 5).multiplyScalar(Math.pow(1 - swallow, 1.4));
    }
    orbitRef.current?.position.copy(world);
    // the hero stays clean (black hole + stars only); planets grow into view as you scroll on
    if (orbitRef.current) {
      const show = (1 - sceneState.heroWeight) * (1 - swallow);
      orbitRef.current.scale.setScalar(Math.max(0.0001, show));
      orbitRef.current.visible = show > 0.01;
    }
    planetWorldPositions.set(planet.id, { x: world.x, y: world.y, z: world.z });

    if (tiltRef.current) ringNormal.set(0, 1, 0).applyQuaternion(tiltRef.current.quaternion);

    hover.current = THREE.MathUtils.damp(hover.current, hovered || selected ? 1 : 0, 8, delta);
    surface.uHover.value = hover.current;

    // hit target grows with distance so planets stay clickable in the wide system view
    if (hitRef.current) {
      const d = camera.position.distanceTo(world);
      hitRef.current.scale.setScalar(Math.max(v.radius * 1.4, d * 0.022));
    }
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    if (!sceneState.planetsInteractive) return;
    e.stopPropagation();
    universeStore.setState({ hoveredPlanet: planet.id });
    document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    if (universeStore.getState().hoveredPlanet === planet.id) universeStore.setState({ hoveredPlanet: null });
    document.body.style.cursor = "";
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (!sceneState.planetsInteractive) return;
    e.stopPropagation();
    universeStore.setState({ selectedPlanet: planet.id, hoveredPlanet: null });
  };

  return (
    <group ref={orbitRef}>
      <group ref={tiltRef} rotation-z={v.axialTilt}>
        <mesh ref={bodyRef}>
          <sphereGeometry args={[v.radius, segments, segments / 2]} />
          <shaderMaterial vertexShader={planetVertex} fragmentShader={planetFragment} uniforms={surface} />
        </mesh>
        {tex.rough && (
          <mesh ref={cloudRef} scale={1.012}>
            <sphereGeometry args={[v.radius, segments, segments / 2]} />
            <shaderMaterial vertexShader={planetVertex} fragmentShader={cloudFragment} uniforms={cloudUniforms} transparent depthWrite={false} blending={THREE.CustomBlending} blendSrc={THREE.OneFactor} blendDst={THREE.OneMinusSrcAlphaFactor} />
          </mesh>
        )}
        {atmo && (
          <mesh scale={ATMO_SCALE}>
            <sphereGeometry args={[v.radius, 64, 32]} />
            <shaderMaterial vertexShader={planetVertex} fragmentShader={atmosphereFragment} uniforms={atmoUniforms} transparent depthWrite={false} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
          </mesh>
        )}
        {v.ring && ringUniforms && (
          <mesh rotation-x={-Math.PI / 2} renderOrder={2}>
            <ringGeometry args={[v.radius * v.ring.inner, v.radius * v.ring.outer, 160, 1]} />
            <shaderMaterial vertexShader={ringVertex} fragmentShader={ringFragment} uniforms={ringUniforms} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.CustomBlending} blendSrc={THREE.OneFactor} blendDst={THREE.OneMinusSrcAlphaFactor} />
          </mesh>
        )}
      </group>

      <mesh ref={hitRef} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>

      {hovered && !selected && (
        <Html center position={[0, v.radius * 2 + 4, 0]} zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
          <div className="w-56 rounded-2xl border border-white/10 bg-black/55 px-4 py-3 text-left backdrop-blur-md">
            <p className="font-display text-[0.62rem] tracking-[0.3em] text-orange">
              PLANET {String(planet.order).padStart(2, "0")} · {planet.chapter.toUpperCase()}
            </p>
            <p className="mt-1 font-display text-lg text-white">{planet.name}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-mist/75">{planet.shortDescription}</p>
          </div>
        </Html>
      )}
    </group>
  );
}
