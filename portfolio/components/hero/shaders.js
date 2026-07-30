export const backdropVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const backdropFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
    vec2 centered = (uv - 0.5) * aspect;

    float wave = fbm(centered * 2.5 + vec2(uTime * 0.08, uTime * 0.05));
    float pulse = sin(uTime * 0.6 + centered.x * 4.0 + centered.y * 3.0) * 0.5 + 0.5;

    vec3 cyan = vec3(0.08, 0.75, 0.88);
    vec3 purple = vec3(0.55, 0.35, 0.92);
    vec3 deep = vec3(0.02, 0.04, 0.09);

    vec3 color = mix(deep, mix(cyan, purple, wave), 0.35 + pulse * 0.15);

    float mouseGlow = 1.0 - smoothstep(0.0, 0.55, distance(uv, uMouse));
    color += mix(cyan, purple, 0.5) * mouseGlow * 0.25;

    float vignette = smoothstep(1.2, 0.2, length(centered));
    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const orbVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const orbFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.5);

    vec3 core = vec3(0.13, 0.82, 0.93);
    vec3 edge = vec3(0.79, 0.55, 0.98);
    vec3 rim = vec3(0.95, 0.98, 1.0);

    float scan = sin(vUv.y * 40.0 + uTime * 3.0 + uMouse.x * 6.28) * 0.5 + 0.5;
    vec3 color = mix(core, edge, fresnel);
    color += rim * fresnel * 0.35;
    color += core * scan * 0.08;

    float alpha = 0.72 + fresnel * 0.28;
    gl_FragColor = vec4(color, alpha);
  }
`;
