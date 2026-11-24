/**
 * Photographic planet shading: real albedo maps, lit by the accretion disk,
 * with soft scattering terminators, ocean glint, city lights, cloud layer,
 * Rayleigh-style limb glow, ring shadows and ring-planet shadowing.
 */

export const planetVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vN;
varying vec3 vPosW;
void main(){
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPosW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const planetFragment = /* glsl */ `
uniform sampler2D uMap;
uniform sampler2D uNight;
uniform sampler2D uRough;
uniform sampler2D uRingMap;
uniform float uHasNight;
uniform float uHasRough;
uniform float uHasRing;
uniform vec3 uLightPos;
uniform vec3 uLightColor;
uniform vec3 uAtmo;
uniform float uAtmoStrength;
uniform vec3 uAmbient;
uniform float uHover;
uniform vec3 uCenter;
uniform vec3 uRingNormal;
uniform float uRingIn;
uniform float uRingOut;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vPosW;

void main(){
  vec3 N = normalize(vN);
  vec3 L = normalize(uLightPos - vPosW);
  vec3 V = normalize(cameraPosition - vPosW);
  vec3 albedo = texture2D(uMap, vUv).rgb;
  float ndl = dot(N, L);

  float diff = max(ndl, 0.0);
  float scatter = (smoothstep(-0.18, 0.12, ndl) - smoothstep(0.12, 0.45, ndl)) * uAtmoStrength;
  vec3 col = albedo * uLightColor * diff;
  col += albedo * uLightColor * vec3(1.0, 0.55, 0.3) * scatter * 0.18;

  if (uHasRough > 0.5){
    float rough = texture2D(uRough, vUv).r;
    vec3 H = normalize(L + V);
    float water = 1.0 - smoothstep(0.35, 0.6, rough);
    float spec = pow(max(dot(N, H), 0.0), 420.0) * water;
    float fres = 0.04 + 0.96 * pow(1.0 - max(dot(H, V), 0.0), 5.0);
    col += uLightColor * spec * (0.45 + fres) * diff;
  }

  if (uHasNight > 0.5){
    vec3 night = texture2D(uNight, vUv).rgb;
    float dark = smoothstep(0.08, -0.2, ndl);
    col += night * night * dark * vec3(1.0, 0.78, 0.5) * 2.6;
  }

  if (uHasRing > 0.5){
    float denom = dot(L, uRingNormal);
    if (abs(denom) > 1e-4){
      float t = dot(uCenter - vPosW, uRingNormal) / denom;
      if (t > 0.0){
        float rr = length(vPosW + L * t - uCenter);
        float u = (rr - uRingIn) / (uRingOut - uRingIn);
        if (u > 0.0 && u < 1.0) col *= 1.0 - texture2D(uRingMap, vec2(u, 0.5)).a * 0.88;
      }
    }
  }

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  float dayside = smoothstep(-0.35, 0.55, ndl);
  col += uAtmo * fresnel * dayside * uAtmoStrength * 0.9;
  col += uAmbient * albedo;
  col += vec3(0.988, 0.64, 0.07) * fresnel * uHover * 0.55;

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;

export const cloudFragment = /* glsl */ `
uniform sampler2D uClouds;
uniform vec3 uLightPos;
uniform vec3 uLightColor;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vPosW;
void main(){
  vec3 N = normalize(vN);
  vec3 L = normalize(uLightPos - vPosW);
  float c = texture2D(uClouds, vUv).g;
  float a = smoothstep(0.18, 0.85, c) * 0.92;
  float ndl = dot(N, L);
  float lit = smoothstep(-0.1, 0.35, ndl);
  vec3 col = vec3(0.96, 0.97, 1.0) * uLightColor * (0.02 + lit) ;
  col = mix(col, col * vec3(1.0, 0.6, 0.38), (1.0 - smoothstep(0.0, 0.3, ndl)) * lit);
  gl_FragColor = vec4(col * a, a);
  #include <colorspace_fragment>
}
`;

/** Thin scattering shell: limb glow on the day side + bright forward-scattered crescent when backlit. */
export const atmosphereFragment = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uLightPos;
uniform vec3 uCenter;
uniform float uStrength;
uniform float uLimb;   // value of -N·V where the shell meets the planet limb
varying vec3 vPosW;
void main(){
  // rendered on the BACK faces of a slightly larger shell: brightest hugging the
  // planet's limb, fading smoothly to nothing at the shell's edge — no hard ring
  vec3 N = normalize(vPosW - uCenter);
  vec3 V = normalize(cameraPosition - vPosW);
  vec3 L = normalize(uLightPos - vPosW);
  float h = clamp(-dot(N, V) / uLimb, 0.0, 1.0);
  float glow = pow(h, 2.4);
  float day = smoothstep(-0.4, 0.4, dot(N, L));
  float forward = pow(max(dot(-V, L), 0.0), 5.0);
  float a = glow * (day * 0.9 + forward * 2.2) * uStrength;
  gl_FragColor = vec4(uColor * a, a);
}
`;

export const ringVertex = /* glsl */ `
varying float vRadius;
varying vec3 vPosW;
void main(){
  vRadius = length(position.xy);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPosW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const ringFragment = /* glsl */ `
uniform sampler2D uRingMap;
uniform float uInner;
uniform float uOuter;
uniform vec3 uLightPos;
uniform vec3 uLightColor;
uniform vec3 uCenter;
uniform float uPlanetR;
uniform vec3 uNormal;
varying float vRadius;
varying vec3 vPosW;
void main(){
  float u = (vRadius - uInner) / (uOuter - uInner);
  if (u < 0.0 || u > 1.0) discard;
  vec4 tex = texture2D(uRingMap, vec2(u, 0.5));
  vec3 L = normalize(uLightPos - vPosW);
  vec3 V = normalize(cameraPosition - vPosW);
  // planet shadow on the rings
  vec3 oc = vPosW - uCenter;
  float b = dot(oc, L);
  float c = dot(oc, oc) - uPlanetR * uPlanetR;
  float shadow = (b < 0.0 && b * b - c > 0.0) ? 0.06 : 1.0;
  float lit = 0.45 + 0.55 * abs(dot(uNormal, L));
  float sameSide = sign(dot(uNormal, L)) * sign(dot(uNormal, V));
  float trans = sameSide > 0.0 ? 1.0 : 0.55; // unlit face glows by transmission
  vec3 col = tex.rgb * uLightColor * lit * shadow * trans;
  float a = tex.a;
  gl_FragColor = vec4(col * a, a);
  #include <colorspace_fragment>
}
`;
