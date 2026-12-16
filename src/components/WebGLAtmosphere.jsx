import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec3 uAccent;
  uniform int uMode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);
    float dist = length(p - ptr);

    vec3 base = vec3(0.039, 0.043, 0.051);
    vec3 ink = vec3(0.11, 0.12, 0.145);
    float grain = (hash(uv * uResolution * 0.45 + fract(uTime * 0.37)) - 0.5) * 0.038;

    if (uMode == 0) {
      // Blueprint A: Suminagashi ink flow & calm negative space
      float t = uTime * 0.14;
      float q = fbm(p * 1.45 + vec2(t * 0.35, -t * 0.25));
      float r = fbm(p * 2.1 + q * 1.35 + (ptr * 0.25));
      float vein = smoothstep(0.42, 0.78, r);
      float sealGlow = exp(-dist * 2.6) * 0.14;
      vec3 col = mix(base, ink, vein * 0.85);
      col += uAccent * (sealGlow + smoothstep(0.68, 0.92, r) * 0.09);
      col += grain * 0.8;
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    if (uMode == 1) {
      // Blueprint B: Brutalist cel telemetry & scanline atmosphere
      float t = uTime * 0.22;
      float scan = sin(uv.y * uResolution.y * 0.42) * 0.014;
      float field = fbm(vec2(p.x * 3.0 + t * 0.2, p.y * 1.5 - t * 0.15));
      float gridX = smoothstep(0.985, 1.0, cos(p.x * 16.0));
      float pulse = exp(-abs(p.y - ptr.y) * 9.0) * 0.12;
      vec3 col = mix(base, ink * 1.15, field * 0.55);
      col += uAccent * (pulse + gridX * 0.07);
      col += scan + grain * 1.15;
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    // Blueprint C: Anamorphic cinema horizon & lens drift
    float t = uTime * 0.18;
    float flare = exp(-abs(p.y + 0.06 - ptr.y * 0.18) * 5.2);
    float mist = fbm(p * 1.8 + vec2(-t * 0.4, t * 0.12));
    vec3 col = mix(base, ink * 1.25, mist * 0.65);
    col += uAccent * (flare * 0.18 + exp(-dist * 2.1) * 0.11);
    col += grain * 0.9;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function hexToRgbArray(hex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return [0.85, 0.255, 0.149];
  return [
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255,
  ];
}

export default function WebGLAtmosphere({ mode = "ink", accentHex = "#d94126", reducedMotion = false }) {
  const hostRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const container = hostRef.current;
    if (!container) return undefined;

    let renderer;
    let scene;
    let camera;
    let geometry;
    let material;
    let mesh;
    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const modeInt = mode === "ink" ? 0 : mode === "grain" ? 1 : 2;
    const [r, g, b] = hexToRgbArray(accentHex);

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
        depth: false,
        stencil: false,
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const cappedDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(cappedDpr);
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight, false);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("aria-hidden", "true");
    canvas.dataset.blueprintMode = mode;
    container.appendChild(canvas);

    scene = new THREE.Scene();
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          (container.clientWidth || window.innerWidth) * cappedDpr,
          (container.clientHeight || window.innerHeight) * cappedDpr
        ),
      },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uAccent: { value: new THREE.Vector3(r, g, b) },
      uMode: { value: modeInt },
    };

    material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetPointer = new THREE.Vector2(0.5, 0.5);
    const finePointer =
      window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024;

    const handlePointerMove = (e) => {
      if (!finePointer) return;
      targetPointer.x = e.clientX / Math.max(window.innerWidth, 1);
      targetPointer.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      if (document.hidden) isVisible = false;
      else isVisible = true;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);

    let lastTime = performance.now();
    const tick = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!isVisible) return;

      uniforms.uTime.value += dt;
      uniforms.uPointer.value.lerp(targetPointer, 0.06);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);

      geometry.dispose();
      material.dispose();
      renderer.dispose();
      try {
        renderer.forceContextLoss();
      } catch {
        // Ignore if context already lost
      }
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [mode, accentHex, reducedMotion]);

  if (reducedMotion || webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="washi-fallback pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 70% 35%, ${accentHex}22, transparent 55%), linear-gradient(180deg, #0a0b0d 0%, #111318 100%)`,
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
