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
  uniform float uVariant;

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

  // Soft glowing drifting embers / spirit particles
  float particleLayer(vec2 uv, float scale, vec2 drift, float seed) {
    vec2 p = uv * scale + drift;
    vec2 id = floor(p);
    vec2 f = fract(p) - 0.5;
    float h = hash(id + seed);
    if (h < 0.72) return 0.0;
    vec2 offset = vec2(hash(id * 1.7 + seed) - 0.5, hash(id * 2.3 + seed) - 0.5) * 0.65;
    float d = length(f - offset);
    float pulse = 0.65 + 0.35 * sin(uTime * 1.6 + h * 12.0);
    return smoothstep(0.14, 0.0, d) * pulse * (h - 0.7) * 3.0;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);

    float ptrGlow = exp(-length(p - ptr) * 2.4) * 0.24;

    // Direction shifts subtly per world variant (rising embers, horizontal wind, surging aura)
    float speed = 0.28 + mod(uVariant, 3.0) * 0.08;
    vec2 flowA = vec2(sin(uTime * 0.2) * 0.35, -uTime * speed);
    vec2 flowB = vec2(-uTime * (speed * 0.45), -uTime * (speed * 0.7));

    float sparks = particleLayer(p, 7.5, flowA, 11.0 + uVariant);
    sparks += particleLayer(p, 13.0, flowB, 47.0 + uVariant) * 0.65;

    // Subtle atmospheric ribbon wave
    float wave = noise(p * 2.4 + vec2(uTime * 0.14, -uTime * 0.09));
    float aura = smoothstep(0.55, 0.92, wave) * 0.14;

    float intensity = clamp(sparks * 0.62 + ptrGlow + aura, 0.0, 0.78);
    vec3 col = uAccent * intensity;

    gl_FragColor = vec4(col, intensity);
  }
`;

function hexToRgbVec(hex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return new THREE.Vector3(0.96, 0.62, 0.42);
  return new THREE.Vector3(
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255
  );
}

export default function WebGLAtmosphere({
  accentHex = "#f59e6c",
  variant = 0,
  reducedMotion = false,
}) {
  const hostRef = useRef(null);
  const targetAccentRef = useRef(hexToRgbVec(accentHex));
  const variantRef = useRef(variant);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    targetAccentRef.current = hexToRgbVec(accentHex);
    variantRef.current = variant;
  }, [accentHex, variant]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const container = hostRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        depth: false,
        stencil: false,
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const cappedDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(cappedDpr);
    renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight,
      false
    );

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          (container.clientWidth || window.innerWidth) * cappedDpr,
          (container.clientHeight || window.innerHeight) * cappedDpr
        ),
      },
      uPointer: { value: new THREE.Vector2(0.65, 0.55) },
      uAccent: { value: targetAccentRef.current.clone() },
      uVariant: { value: variantRef.current },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetPointer = new THREE.Vector2(0.65, 0.55);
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
      isVisible = !document.hidden;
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
      uniforms.uAccent.value.lerp(targetAccentRef.current, 0.08);
      uniforms.uVariant.value = variantRef.current;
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
  }, [reducedMotion]);

  if (reducedMotion || webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage: `radial-gradient(circle at 75% 30%, ${accentHex}29, transparent 52%)`,
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden mix-blend-screen"
    />
  );
}
