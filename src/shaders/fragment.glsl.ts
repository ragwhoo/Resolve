export const fragmentShader = `
precision highp float;

uniform float uTime;
uniform float uOpacity;

varying vec2 vUv;

// --- Wave generation ---

float wave(vec2 uv, float time, vec2 dir, float freq, float amp, float speed) {
  float d = dot(uv - 0.5, normalize(dir));
  return amp * sin(d * freq * 6.2832 + time * speed);
}

float waveHeight(vec2 uv, float time) {
  float h = 0.0;
  h += wave(uv, time, vec2( 1.0,  0.3), 1.8, 0.30, 1.8);
  h += wave(uv, time, vec2(-0.6,  0.8), 2.2, 0.22, 2.2);
  h += wave(uv, time, vec2( 0.2, -1.0), 2.8, 0.16, 1.4);
  h += wave(uv, time, vec2( 0.9,  0.5), 3.5, 0.10, 2.8);
  h += wave(uv, time, vec2(-0.4, -0.9), 4.0, 0.07, 3.2);
  return h;
}

// --- Auto ripple ---

float autoRipple(vec2 uv, float time, vec2 origin, float freq, float speed, float amp) {
  float d = distance(uv, origin);
  return amp * sin(d * freq - time * speed) * exp(-d * 1.5);
}

// --- Wave interaction foam ---

float waveInteraction(vec2 uv, float time) {
  float h1 = wave(uv, time, vec2( 1.0,  0.3), 1.8, 0.30, 1.8);
  float h2 = wave(uv, time, vec2(-0.6,  0.8), 2.2, 0.22, 2.2);
  float h3 = wave(uv, time, vec2( 0.2, -1.0), 2.8, 0.16, 1.4);
  float interaction = abs(h1 + h2) + abs(h2 + h3) + abs(h1 + h3);
  return smoothstep(0.6, 1.2, interaction);
}

// --- Normal via finite differences ---

vec3 calculateNormal(vec2 uv, float time) {
  float eps = 0.001;
  float hL = waveHeight(uv + vec2(-eps, 0.0), time);
  float hR = waveHeight(uv + vec2( eps, 0.0), time);
  float hD = waveHeight(uv + vec2(0.0, -eps), time);
  float hU = waveHeight(uv + vec2(0.0,  eps), time);
  float dx = (hR - hL) / (2.0 * eps);
  float dy = (hU - hD) / (2.0 * eps);
  return normalize(vec3(-dx, -dy, 1.0));
}

void main() {
  vec2 uv = vUv;
  float time = uTime * 0.4;

  // --- Height field ---

  float h = waveHeight(uv, time);

  // Two drifting auto ripples
  float r1 = autoRipple(uv, time, vec2(
    0.5 + 0.3 * sin(time * 0.3),
    0.5 + 0.2 * cos(time * 0.25)
  ), 22.0, 2.5, 0.06);

  float r2 = autoRipple(uv, time, vec2(
    0.5 + 0.25 * sin(time * 0.4 + 1.5),
    0.5 + 0.18 * cos(time * 0.35 + 2.0)
  ), 28.0, 3.0, 0.05);

  float totalHeight = h + r1 + r2;

  // --- Color palette (near-black) ---

  vec3 deep    = vec3(0.0);
  vec3 mid     = vec3(0.005);
  vec3 shallow = vec3(0.015);
  vec3 peak    = vec3(0.04);
  vec3 foam    = vec3(1.0);

  // --- Color by height ---

  vec3 color = mix(deep, mid, smoothstep(-0.35, -0.05, totalHeight));
  color = mix(color, shallow, smoothstep(-0.05, 0.35, totalHeight));
  color = mix(color, peak, smoothstep(0.35, 0.7, totalHeight));

  // --- Foam ---

  float foamMask = smoothstep(0.5, 0.85, totalHeight);
  foamMask += waveInteraction(uv, time) * 0.4;
  foamMask = clamp(foamMask, 0.0, 1.0);
  color = mix(color, foam, foamMask * 0.55);

  // --- Normal-based lighting ---

  vec3 normal = calculateNormal(uv, time);

  vec3 lightDir = normalize(vec3(-0.4, -0.3, 0.9));
  float diff = max(dot(normal, lightDir), 0.0);
  float ambient = 0.25;
  float lighting = ambient + (1.0 - ambient) * diff;
  color *= lighting;

  vec3 fillDir = normalize(vec3(0.5, -0.2, 0.7));
  float fill = 0.5 * max(dot(normal, fillDir), 0.0);
  color = mix(color, foam, fill * 0.05);

  // --- Specular ---

  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);
  float spec = pow(max(dot(normal, halfVec), 0.0), 48.0);
  color = mix(color, foam, spec * 0.7);

  vec3 halfVec2 = normalize(fillDir + viewDir);
  float spec2 = pow(max(dot(normal, halfVec2), 0.0), 32.0);
  color = mix(color, foam, spec2 * 0.12);

  // --- Fresnel ---

  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
  color = mix(color, foam, fresnel * 0.1);

  // --- Edge vignette ---

  float distToEdge = distance(uv, vec2(0.5)) * 1.5;
  float vignette = 1.0 - smoothstep(0.0, 1.0, distToEdge);
  color *= (0.7 + 0.3 * vignette);

  // --- Output ---

  gl_FragColor = vec4(color, uOpacity);
}
`
