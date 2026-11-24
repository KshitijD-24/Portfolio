
/**
 * Background sky cubemap — intentionally pitch black so the content, not the
 * background, draws the eye. Kept as a (tiny) cubemap because the black hole
 * shader samples it for gravitational lensing.
 */
export const skyVertex = /* glsl */ `
varying vec3 vDir;
void main(){
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const skyFragment = /* glsl */ `
varying vec3 vDir;
void main(){
  // pitch-black space: stars are drawn separately as crisp points (StarPoints)
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
`;
