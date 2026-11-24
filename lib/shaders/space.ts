import { noiseGLSL } from "./noise";

/** Distant spiral galaxy: tiny soft sprites with differential rotation on the GPU. */
export const galaxyVertex = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
uniform float uTime;
uniform float uPixelRatio;
uniform float uRadius;
uniform float uHover;
varying vec3 vColor;
void main(){
  vec3 p = position;
  float r = length(p.xz);
  float a = atan(p.x, p.z) + uTime * 0.012 / (0.25 + r / uRadius);
  p.x = sin(a) * r;
  p.z = cos(a) * r;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(aSize * uPixelRatio * (300.0 / -mv.z), 1.0);
  vColor = aColor * (1.0 + uHover * 0.6);
}
`;

export const galaxyFragment = /* glsl */ `
uniform float uOpacity;
varying vec3 vColor;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 4.0) * uOpacity;
  gl_FragColor = vec4(vColor * a, a);
}
`;

/** Slow-drifting micro dust that gives motion parallax as the camera travels. */
export const dustVertex = /* glsl */ `
attribute float aSize;
attribute float aPhase;
uniform float uTime;
uniform float uPixelRatio;
varying float vAlpha;
void main(){
  vec3 p = position;
  p.y += sin(uTime * 0.05 + aPhase * 6.2831) * 2.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixelRatio * (60.0 / -mv.z);
  vAlpha = smoothstep(220.0, 15.0, -mv.z) * smoothstep(0.5, 6.0, -mv.z) * 0.35;
}
`;

export const dustFragment = /* glsl */ `
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vAlpha;
  gl_FragColor = vec4(vec3(0.8) * a * 0.6, a * 0.6);
}
`;

/** Volumetric-looking nebula veil on a camera-facing plane, for depth between camera and sky. */
export const veilVertex = /* glsl */ `
varying vec2 vUv;
varying float vFade;
void main(){
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vFade = smoothstep(30.0, 160.0, -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

export const veilFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
varying float vFade;
${noiseGLSL}
void main(){
  vec2 uv = vUv - 0.5;
  float fall = smoothstep(0.5, 0.0, length(uv));
  vec3 p = vec3(uv * 2.2, uSeed + uTime * 0.004);
  float n = fbm(p + fbm(p * 1.4 + 2.0, 4) * 0.9, 5);
  float dens = smoothstep(-0.1, 0.8, n) * fall;
  dens *= dens;
  vec3 col = mix(uColorA, uColorB, smoothstep(0.1, 0.7, n));
  float a = dens * uOpacity * vFade;
  gl_FragColor = vec4(col * a, a);
}
`;
