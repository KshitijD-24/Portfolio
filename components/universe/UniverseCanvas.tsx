"use client";

import { Component, Suspense, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { QualitySettings } from "@/lib/device";
import { universeStore } from "@/lib/universe-store";
import UniverseScene from "./UniverseScene";

interface Props {
  quality: QualitySettings;
  reducedMotion: boolean;
}

class SceneErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("[universe] 3D scene failed, showing static fallback", error);
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** The single WebGL canvas behind the whole page. Loaded with next/dynamic (ssr: false). */
export default function UniverseCanvas({ quality, reducedMotion }: Props) {
  const [dpr, setDpr] = useState(() => Math.min(quality.maxDpr, typeof window !== "undefined" ? window.devicePixelRatio : 1));

  return (
    <SceneErrorBoundary onError={() => universeStore.setState({ webgl: "unsupported" })}>
      <Canvas
        className="universe-canvas"
        dpr={dpr}
        camera={{ fov: 42, near: 0.5, far: 6000, position: [-80, 10, 100] }}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false, stencil: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NoToneMapping;
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            universeStore.setState({ webgl: "unsupported" });
          });
          universeStore.setState({ loadProgress: Math.max(universeStore.getState().loadProgress, 0.25) });
        }}
        aria-hidden
        tabIndex={-1}
      >
        <PerformanceMonitor
          onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
          onIncline={() => setDpr((d) => Math.min(quality.maxDpr, d + 0.25))}
          flipflops={3}
          onFallback={() => setDpr(1)}
        />
        <Suspense fallback={null}>
          <UniverseScene quality={quality} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}
