"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";
import type { QualitySettings } from "@/lib/device";
import { universeStore } from "@/lib/universe-store";
import { orbitClock, sceneState } from "@/lib/orbits";
import { PlanetSystem } from "@/components/planets/PlanetSystem";
import { SkyBake } from "./SkyBake";
import { BlackHole } from "./BlackHole";
import { Dust } from "./Atmospherics";
import { CameraRig } from "./CameraRig";
import { StarPoints } from "./StarPoints";
import { Mist } from "./Mist";

interface Props {
  quality: QualitySettings;
  reducedMotion: boolean;
}

/** Reports real texture download progress to the loader and flags readiness once frames are drawn. */
function LoadTracker({ skyReady }: { skyReady: boolean }) {
  const { active, progress, total } = useProgress();
  const frames = useRef(0);
  const done = useRef(false);
  useEffect(() => {
    const p = 0.35 + 0.55 * (total ? progress / 100 : 0);
    universeStore.setState({ loadProgress: Math.max(universeStore.getState().loadProgress, p) });
  }, [progress, total]);
  useFrame(() => {
    if (done.current || !skyReady) return;
    frames.current += 1;
    const texturesDone = !active && (total === 0 ? frames.current > 30 : progress >= 100);
    // ready only once textures are in AND the black hole has actually drawn a few frames
    if ((frames.current > 4 && texturesDone && sceneState.bhFrames > 6) || frames.current > 900) {
      done.current = true;
      universeStore.setState({ sceneReady: true, loadProgress: 1 });
    }
  });
  return null;
}

/**
 * Orbits run at full speed in the solar-system overview, where the motion is the
 * point. When the camera follows a single planet they ease down to a crawl, so the
 * star field never sweeps past the reader (a common cause of motion sickness).
 */
function OrbitClock({ animate }: { animate: boolean }) {
  const rate = useRef(0.12);
  useFrame((_, d) => {
    if (!animate) return;
    const dt = Math.min(d, 0.1);
    const want = 0.1 + 0.9 * sceneState.systemWeight * (1 - sceneState.focusWeight);
    rate.current = THREE.MathUtils.damp(rate.current, want, 1.2, dt);
    orbitClock.t += dt * rate.current;
  });
  return null;
}

export default function UniverseScene({ quality, reducedMotion }: Props) {
  const [sky, setSky] = useState<THREE.Texture | null>(null);
  const onSky = useCallback((t: THREE.Texture) => setSky(t), []);
  const animate = !reducedMotion;

  useEffect(() => {
    universeStore.setState({ loadProgress: Math.max(universeStore.getState().loadProgress, 0.3) });
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <SkyBake size={quality.skySize} onReady={onSky} />
      <OrbitClock animate={animate} />
      <CameraRig reducedMotion={reducedMotion} />

      <StarPoints count={quality.stars} animate={animate} />
      <Dust count={quality.dust} animate={animate} />

      <PlanetSystem tier={quality.textures} segments={quality.planetSegments} animate={animate} />
      {sky && <BlackHole sky={sky} steps={quality.bhSteps} animate={animate} />}
      <LoadTracker skyReady={!!sky} />

      <EffectComposer multisampling={quality.msaa} frameBufferType={THREE.HalfFloatType}>
        <Mist steps={quality.mistSteps} animate={animate} />
        <Bloom mipmapBlur intensity={0.4} luminanceThreshold={1.15} luminanceSmoothing={0.35} radius={0.55} />
        <ChromaticAberration
          offset={new THREE.Vector2(quality.chromatic ? 0.0006 : 0, quality.chromatic ? 0.0004 : 0)}
          radialModulation
          modulationOffset={0.4}
        />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        <Vignette offset={0.2} darkness={0.85} />
        <Noise premultiply blendFunction={BlendFunction.SCREEN} opacity={0.22} />
      </EffectComposer>
    </>
  );
}
