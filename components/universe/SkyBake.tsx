"use client";

import { useEffect } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { skyFragment, skyVertex } from "@/lib/shaders/sky";

/**
 * Renders the procedural deep-space sky into a cubemap once, one face per
 * frame (no long GPU stall), then uses it as the scene background and as the
 * light the black hole lenses.
 */
export function SkyBake({ size, onReady }: { size: number; onReady: (tex: THREE.Texture) => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);

  useEffect(() => {
    const rt = new THREE.WebGLCubeRenderTarget(size, {
      type: THREE.HalfFloatType,
      generateMipmaps: false,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
    });
    const skyScene = new THREE.Scene();
    const geo = new THREE.SphereGeometry(10, 96, 48);
    const mat = new THREE.ShaderMaterial({
      vertexShader: skyVertex,
      fragmentShader: skyFragment,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
    });
    skyScene.add(new THREE.Mesh(geo, mat));
    const cubeCam = new THREE.CubeCamera(0.1, 100, rt);
    cubeCam.coordinateSystem = gl.coordinateSystem;
    (cubeCam as THREE.CubeCamera & { updateCoordinateSystem?: () => void }).updateCoordinateSystem?.();
    const cams = cubeCam.children as THREE.PerspectiveCamera[];

    let face = 0;
    let raf = 0;
    let cancelled = false;
    const step = () => {
      if (cancelled) return;
      const prevTarget = gl.getRenderTarget();
      const prevXr = gl.xr.enabled;
      gl.xr.enabled = false;
      rt.texture.generateMipmaps = face === 5;
      gl.setRenderTarget(rt, face);
      gl.render(skyScene, cams[face]);
      gl.setRenderTarget(prevTarget);
      gl.xr.enabled = prevXr;
      face += 1;
      if (face < 6) raf = requestAnimationFrame(step);
      else {
        scene.background = rt.texture;
        onReady(rt.texture);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (scene.background === rt.texture) scene.background = null;
      rt.dispose();
      geo.dispose();
      mat.dispose();
    };
  }, [gl, scene, size, onReady]);

  return null;
}
