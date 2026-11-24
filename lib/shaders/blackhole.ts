import { noiseGLSL } from "./noise";

/**
 * Physically based Schwarzschild black hole (in the spirit of Luminet 1979 and
 * the James et al. 2015 "Interstellar" paper).
 * Each pixel's view ray is integrated through a Schwarzschild metric
 * (photon geodesic: a = -1.5·h²·r / |r|⁵, units of the Schwarzschild radius),
 * so the accretion disk is gravitationally lensed into the classic halo,
 * a photon ring appears from multiply-bent rays, and the background sky is
 * distorted around the shadow (an Einstein ring of lensed stars).
 * The disk is a thin, optically thick Novikov–Thorne disk starting at the ISCO
 * (r = 3 rs). Each crossing is shaded with the exact redshift factor for a
 * Keplerian emitter, g = sqrt(1 - 1.5/r) / (1 - Ω·λ), so the approaching side is
 * Doppler-beamed brighter and bluer and the receding side dimmer and redder;
 * the colour is a blackbody at the observed temperature g·T(r).
 * Rendered on a bounding sphere so it composes with the rest of the 3D scene.
 */
export const bhVertex = /* glsl */ `
varying vec3 vWorld;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const bhFragment = /* glsl */ `
#define MAX_STEPS 260
uniform samplerCube uSky;
uniform float uTime;
uniform vec3 uCenter;
uniform float uScale;      // world units per Schwarzschild radius
uniform float uBound;      // bounding radius in rs
uniform float uDiskIn;
uniform float uDiskOut;
uniform float uIntensity;
uniform int uSteps;
uniform float uCollapse;   // easter egg: 0 → 1 as the hole swallows everything
varying vec3 vWorld;
${noiseGLSL}


float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash22(vec2 p){ float n = hash21(p); return vec2(n, hash21(p + n + 17.0)); }

/** blackbody colour (linear RGB, max channel = 1) for a temperature in kelvin */
vec3 blackbody(float t){
  t = clamp(t, 1000.0, 40000.0) / 100.0;
  float r = t <= 66.0 ? 1.0 : clamp(1.29293618606 * pow(t - 60.0, -0.1332047592), 0.0, 1.0);
  float g = t <= 66.0 ? clamp(0.39008157876 * log(t) - 0.63184144378, 0.0, 1.0)
                      : clamp(1.12989086089 * pow(t - 60.0, -0.0755148492), 0.0, 1.0);
  float b = t >= 66.0 ? 1.0 : (t <= 19.0 ? 0.0 : clamp(0.54320678911 * log(t - 10.0) - 1.19625408914, 0.0, 1.0));
  return pow(vec3(r, g, b), vec3(2.2));
}

/** Novikov–Thorne-like radial flux, normalised to 1 at its peak (r ≈ 1.36 r_in) */
float diskFlux(float rr){
  float f = (1.0 - sqrt(uDiskIn / rr)) / (rr * rr * rr);
  float rp = uDiskIn * 49.0 / 36.0;
  float fp = (1.0 - sqrt(uDiskIn / rp)) / (rp * rp * rp);
  return max(f / fp, 0.0);
}

/**
 * Emission from one crossing of the disk plane.
 * lambda: the photon's angular momentum about the disk axis (conserved).
 */
vec4 sampleDisk(vec3 p, float rr, float lambda){
  float omega = sqrt(0.5 / (rr * rr * rr));            // Keplerian Ω (M = rs/2)
  float g = sqrt(max(1.0 - 1.5 / rr, 1e-4)) / max(1.0 - omega * lambda, 0.05);

  // magnetorotational turbulence: filaments sheared by differential rotation
  float phi = atan(p.z, p.x);
  float a = phi - uTime * omega * (0.9 + uCollapse * 12.0);
  float lr = log(rr);
  float n = fbm(vec3(lr * 7.0, cos(a) * 1.4, sin(a) * 1.4), 5);
  float n2 = fbm(vec3(lr * 14.0, cos(a) * 3.2, sin(a) * 3.2), 3);
  float n3 = fbm(vec3(lr * 40.0, cos(a) * 7.0, sin(a) * 7.0), 2);
  float turb = clamp(0.8 + 0.42 * n + 0.12 * n2 + 0.07 * n3, 0.3, 1.6);

  float F = diskFlux(rr) * turb;
  float T = 7000.0 * pow(max(F, 1e-4), 0.25);        // emitted temperature
  vec3 c = blackbody(g * T) * pow(g, 3.0) * F * uIntensity * 3.4;

  float edge = smoothstep(uDiskIn, uDiskIn * 1.03, rr) * (1.0 - smoothstep(uDiskOut * 0.7, uDiskOut, rr));
  return vec4(c, edge); // a thin disk is optically thick: fully opaque where it exists
}

/** faint, thinning gas spiralling from the ISCO into the horizon (plunging region) */
vec4 samplePlunge(vec3 p, float rr, float lambda){
  float g = sqrt(max(1.0 - 1.0 / rr, 1e-4)) * 0.8;
  float phi = atan(p.z, p.x);
  float spiral = fbm(vec3(log(rr) * 9.0 + phi * 0.6, cos(phi) * 1.2, sin(phi) * 1.2), 3) * 0.5 + 0.5;
  float k = smoothstep(1.05, uDiskIn, rr);
  float F = 0.06 * k * k * spiral;
  vec3 c = blackbody(4200.0 * g) * F * g * g * uIntensity * 3.4;
  return vec4(c, 0.35 * k);
}

/** procedural star field, sampled along the bent ray (lensed stars) */
vec3 starField(vec3 d){
  float lat = asin(clamp(d.y, -1.0, 1.0));
  float lon = atan(d.z, d.x);
  vec2 gcoord = vec2(lon * cos(lat), lat) * 68.0;
  vec2 id = floor(gcoord);
  vec2 f = fract(gcoord);
  float h = hash21(id);
  if (h > 0.13) return vec3(0.0);
  vec2 sp = 0.2 + 0.6 * hash22(id + 3.1);
  float dd = length(f - sp);
  float w = 0.05 + 0.04 * hash21(id + 9.7);
  float bright = (0.22 + 0.2 * hash21(id + 5.3)) * exp(-dd * dd / (w * w));
  return vec3(bright) * mix(vec3(1.0, 0.92, 0.82), vec3(0.85, 0.9, 1.0), hash21(id + 1.9));
}

void main(){
  vec3 ro = (cameraPosition - uCenter) / uScale;
  vec3 rd = normalize((vWorld - uCenter) / uScale - ro);

  float b = dot(ro, rd);
  float c = dot(ro, ro) - uBound * uBound;
  float disc = b * b - c;
  if (disc < 0.0) discard;
  float t0 = -b - sqrt(disc);
  vec3 pos = ro + rd * max(t0, 0.0);
  vec3 vel = rd;
  vec3 hv = cross(pos, vel);
  float h2 = dot(hv, hv);
  float lambda = hv.y; // photon angular momentum about the disk's spin axis

  bool horizon = false;
  // the loop only records where the ray crosses the disk plane (up to two
  // crossings); all the expensive shading happens once, after the loop
  vec3 hitA = vec3(0.0); float rA = 0.0;
  vec3 hitB = vec3(0.0); float rB = 0.0;
  int hits = 0;

  for (int i = 0; i < MAX_STEPS; i++){
    if (i >= uSteps) break;
    float r2 = dot(pos, pos);
    float r = sqrt(r2);
    // slightly finer steps close to the photon sphere keep the photon ring crisp
    float dt = clamp(0.06 * (r - 0.9) * (0.75 + 0.25 * smoothstep(0.0, 0.6, abs(r - 1.5))), 0.01, 1.2);
    vec3 prev = pos;
    vel += (-1.5 * h2 * pos / (r2 * r2 * r)) * dt;
    pos += vel * dt;
    if (prev.y * pos.y < 0.0){
      vec3 hit = mix(prev, pos, prev.y / (prev.y - pos.y));
      float rr = length(hit.xz);
      if (rr > 1.02 && rr < uDiskOut){
        if (hits == 0){ hitA = hit; rA = rr; } else { hitB = hit; rB = rr; }
        hits += 1;
        // stop once the ray meets the opaque body of the disk
        bool opaque = rr > uDiskIn * 1.03 && rr < uDiskOut * 0.7;
        if (opaque || hits >= 2) break;
      }
    }
    if (r2 < 1.0){ horizon = true; break; }
    if (r > uBound && dot(pos, vel) > 0.0) break;
  }

  vec3 col = vec3(0.0);
  float alpha = 0.0;
  if (hits >= 1){
    vec4 d = rA > uDiskIn ? sampleDisk(hitA, rA, lambda) : samplePlunge(hitA, rA, lambda);
    col += d.rgb * d.a;
    alpha += d.a;
  }
  if (hits >= 2){
    vec4 d = rB > uDiskIn ? sampleDisk(hitB, rB, lambda) : samplePlunge(hitB, rB, lambda);
    col += (1.0 - alpha) * d.rgb * d.a;
    alpha += (1.0 - alpha) * d.a;
  }

  float imp = sqrt(h2);
  float lensMask = horizon ? 1.0 : 1.0 - smoothstep(4.5, 9.0, imp);
  vec3 sky = horizon ? vec3(0.0) : starField(normalize(vel));
  vec3 outc = col + (1.0 - alpha) * sky * lensMask;
  float outa = alpha + (1.0 - alpha) * lensMask;
  gl_FragColor = vec4(outc, outa); // premultiplied
}
`;
