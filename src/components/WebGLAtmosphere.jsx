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
  uniform float uVelocity;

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
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  float sparks(vec2 uv, float scale, vec2 drift, float seed, float size) {
    vec2 p = uv * scale + drift;
    vec2 id = floor(p);
    vec2 f = fract(p) - 0.5;
    float h = hash(id + seed);
    if (h < 0.68) return 0.0;
    vec2 offset = vec2(hash(id * 1.9 + seed) - 0.5, hash(id * 2.7 + seed) - 0.5) * 0.65;
    float d = length(f - offset);
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.6 + h * 18.0);
    return smoothstep(size, 0.0, d) * twinkle * (h - 0.66) * 3.4;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);
    float ptrDist = length(p - ptr);
    float ptrGlow = exp(-ptrDist * 2.1) * 0.30;

    // Velocity-reactive subtle vertical warp on scroll
    float velBoost = clamp(abs(uVelocity) * 0.22, 0.0, 0.35);
    vec2 pFlow = p + vec2(0.0, uVelocity * 0.04);

    float effect = 0.0;
    int mode = int(uVariant + 0.5);

    if (mode == 0) {
      // Demon Slayer: Rising Hinokami Kagura flame ribbons & embers
      float swirl = fbm(vec2(pFlow.x * 2.2 + sin(pFlow.y * 3.0 - uTime * 0.9) * 0.35, pFlow.y * 2.4 - uTime * 0.55));
      float ribbon = smoothstep(0.46, 0.86, swirl) * 0.42;
      float embers = sparks(pFlow, 8.0, vec2(sin(uTime * 0.4) * 0.4, -uTime * 0.65), 11.0, 0.14);
      embers += sparks(pFlow, 15.0, vec2(-uTime * 0.25, -uTime * 1.05), 31.0, 0.12) * 0.75;
      effect = ribbon + embers * (0.75 + velBoost);
    } else if (mode == 1) {
      // Attack on Titan: Sweeping Rumbling steam storm & amber shockwave diagonals
      vec2 rot = vec2(pFlow.x * 0.8 + pFlow.y * 0.6, -pFlow.x * 0.6 + pFlow.y * 0.8);
      float storm = fbm(rot * 2.6 + vec2(-uTime * 0.45, uTime * 0.2));
      float ash = sparks(rot, 10.0, vec2(-uTime * 0.85, uTime * 0.25), 19.0, 0.13);
      float flare = smoothstep(0.55, 0.95, storm) * 0.36;
      effect = flare + ash * (0.7 + velBoost);
    } else if (mode == 2) {
      // Jujutsu Kaisen: Concentric Domain Expansion cursed pulse rings
      float ringWave = sin(ptrDist * 16.0 - uTime * 3.2) * 0.5 + 0.5;
      float rings = pow(ringWave, 5.0) * exp(-ptrDist * 1.35) * 0.55;
      float curse = fbm(pFlow * 3.1 + vec2(uTime * 0.22, -uTime * 0.28));
      float motes = sparks(pFlow, 11.0, vec2(0.0, -uTime * 0.35), 43.0, 0.15);
      effect = rings + smoothstep(0.52, 0.92, curse) * 0.26 + motes * (0.65 + velBoost);
    } else if (mode == 3) {
      // Solo Leveling: Vertical Shadow Monarch cyan mana streaks
      float streakNoise = noise(vec2(pFlow.x * 18.0, pFlow.y * 1.2 - uTime * 1.6));
      float streaks = pow(streakNoise, 3.2) * 0.48;
      float arise = sparks(pFlow, 12.0, vec2(0.0, -uTime * 1.25), 67.0, 0.11);
      effect = streaks + arise * (0.85 + velBoost);
    } else if (mode == 4) {
      // One Piece: Radiant Gear 5 sunbeams & Grand Line sea mist
      float angle = atan(pFlow.y - 0.15, pFlow.x - 0.35);
      float rays = pow(0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.55), 3.0) * 0.28;
      float mist = fbm(pFlow * 2.2 + vec2(-uTime * 0.35, sin(uTime * 0.4) * 0.15));
      float goldDust = sparks(pFlow, 9.0, vec2(-uTime * 0.5, -uTime * 0.3), 89.0, 0.14);
      effect = rays + smoothstep(0.5, 0.9, mist) * 0.24 + goldDust * (0.7 + velBoost);
    } else {
      // Chainsaw Man: Kinetic ripcord diagonal slashes & blood-orange sparks
      vec2 slashUv = vec2(pFlow.x * 0.7 - pFlow.y * 0.7, pFlow.x * 0.7 + pFlow.y * 0.7);
      float slash = pow(0.5 + 0.5 * sin(slashUv.y * 22.0 - uTime * 4.5), 8.0) * 0.26;
      float chaos = fbm(pFlow * 3.8 + vec2(uTime * 0.5, uTime * 0.35));
      float ripSparks = sparks(slashUv, 13.0, vec2(-uTime * 1.4, 0.0), 103.0, 0.12);
      effect = slash + smoothstep(0.58, 0.94, chaos) * 0.28 + ripSparks * (0.9 + velBoost);
    }

    // Subtle filmic edge grain
    float grain = (hash(vUv * uResolution + fract(uTime) * 100.0) - 0.5) * 0.04;
    float intensity = clamp(effect + ptrGlow + velBoost * 0.12 + grain, 0.0, 0.85);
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

/**
 * Single shared ambient WebGL canvas for the entire exhibition.
 * Respects <=1 WebGL context budget, DPR <= 1.5, low-power preference,
 * IntersectionObserver pausing, and full .dispose() cleanup.
 */
export default function WebGLAtmosphere({
  accentHex = "#f59e6c",
  variant = 0,
  scrollVelocityRef = null,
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
      uPointer: { value: new THREE.Vector2(0.68, 0.52) },
      uAccent: { value: targetAccentRef.current.clone() },
      uVariant: { value: variantRef.current },
      uVelocity: { value: 0 },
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

    const targetPointer = new THREE.Vector2(0.68, 0.52);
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
      { threshold: 0.01 }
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
      uniforms.uPointer.value.lerp(targetPointer, 0.08);
      uniforms.uAccent.value.lerp(targetAccentRef.current, 0.09);
      uniforms.uVariant.value = variantRef.current;

      const rawVel = scrollVelocityRef?.current ?? 0;
      const clampedVel = Math.max(-2.5, Math.min(2.5, rawVel * 0.04));
      uniforms.uVelocity.value += (clampedVel - uniforms.uVelocity.value) * 0.12;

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
  }, [reducedMotion, scrollVelocityRef]);

  if (reducedMotion || webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          backgroundImage: `radial-gradient(circle at 75% 32%, ${accentHex}24, transparent 54%)`,
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden mix-blend-screen"
    />
  );
}
