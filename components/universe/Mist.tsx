"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { BlendFunction, Effect, EffectAttribute } from "postprocessing";

/**
 * Volumetric space mist, rendered as a post-process over the depth buffer.
 * Each pixel marches a few steps along its view ray through a slowly evolving
 * 3D noise field that hugs the orbital plane. The mist is lit by the black
 * hole's accretion disk (warm near the centre, forward-scattering towards it)
 * and fades distant planets slightly, giving real aerial depth. Kept faint on
 * purpose: content first, atmosphere second.
 */
const fragment = /* glsl */ `
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uDensity;
uniform vec3 uCool;
uniform vec3 uWarm;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < OCTAVES; i++) {
    s += a * vnoise(p);
    p = p * 2.07 + vec3(1.7, 9.2, 3.1);
    a *= 0.5;
  }
  return s;
}

float mistDensity(vec3 p) {
  float r = length(p.xz);
  float height = exp(-abs(p.y) / 38.0);
  float disk = smoothstep(620.0, 140.0, r) * smoothstep(18.0, 70.0, r);
  vec3 q = p * 0.0028 + vec3(uTime * 0.003, uTime * 0.0008, uTime * 0.002);
  float n = smoothstep(0.3, 0.75, fbm(q));
  return n * height * disk;
}

void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  vec3 world = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
  vec3 ray = world - uCamPos;
  float sceneDist = length(ray);
  vec3 rd = ray / max(sceneDist, 1e-4);
  float maxD = min(sceneDist, 1150.0);
  float stepLen = maxD / float(STEPS);
  // interleaved-gradient jitter: hides step banding without visible grain
  float jitter = 0.25 + 0.5 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

  float trans = 1.0;
  vec3 scat = vec3(0.0);
  for (int i = 0; i < STEPS; i++) {
    vec3 p = uCamPos + rd * ((float(i) + jitter) * stepLen);
    float d = mistDensity(p) * uDensity * stepLen;
    if (d < 1e-5) continue;
    float rc = length(p);
    // light from the accretion disk at the origin: warm falloff + forward scattering
    float mu = max(dot(rd, -p / max(rc, 1e-3)), 0.0);
    float phase = 0.6 + 0.4 * pow(mu, 4.0);
    vec3 lit = uCool + uWarm * exp(-rc / 85.0) * phase;
    scat += trans * d * lit;
    trans *= exp(-d * 0.6);
  }
  outputColor = vec4(inputColor.rgb * trans + scat, inputColor.a);
}
`;

class MistEffectImpl extends Effect {
  constructor(steps: number, octaves: number) {
    super("MistEffect", fragment, {
      attributes: EffectAttribute.DEPTH,
      blendFunction: BlendFunction.NORMAL,
      defines: new Map([
        ["STEPS", String(steps)],
        ["OCTAVES", String(octaves)],
      ]),
      uniforms: new Map<string, THREE.Uniform>([
        ["uProjInv", new THREE.Uniform(new THREE.Matrix4())],
        ["uCamWorld", new THREE.Uniform(new THREE.Matrix4())],
        ["uCamPos", new THREE.Uniform(new THREE.Vector3())],
        ["uTime", new THREE.Uniform(0)],
        ["uDensity", new THREE.Uniform(0.0026)],
        // navy haze (#14213D family) and the gold of the accretion disk, in linear light
        ["uCool", new THREE.Uniform(new THREE.Vector3(0.016, 0.02, 0.03))],
        ["uWarm", new THREE.Uniform(new THREE.Vector3(0.4, 0.24, 0.09))],
      ]),
    });
  }
}

export function Mist({ steps, animate }: { steps: number; animate: boolean }) {
  const effect = useMemo(() => new MistEffectImpl(steps, steps > 6 ? 4 : 3), [steps]);
  useFrame(({ camera }, d) => {
    const u = effect.uniforms;
    (u.get("uProjInv")!.value as THREE.Matrix4).copy(camera.projectionMatrixInverse);
    (u.get("uCamWorld")!.value as THREE.Matrix4).copy(camera.matrixWorld);
    (u.get("uCamPos")!.value as THREE.Vector3).setFromMatrixPosition(camera.matrixWorld);
    if (animate) u.get("uTime")!.value += Math.min(d, 0.1);
  });
  return <primitive object={effect} dispose={null} />;
}
