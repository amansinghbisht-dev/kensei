import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import WebGLAtmosphere from "./WebGLAtmosphere";
import ArtworkPlate from "./ArtworkPlate";

export default function HeroStage({
  works,
  activeIndex,
  onSelectWork,
  reducedMotion,
  onToggleMotion,
  dataSource,
}) {
  const rootRef = useRef(null);
  const bannerWrapRef = useRef(null);
  const incomingBannerRef = useRef(null);
  const watermarkRef = useRef(null);
  const posterTiltRef = useRef(null);
  const posterGlareRef = useRef(null);
  const ctaRef = useRef(null);
  const tablistRef = useRef(null);
  const tabRefs = useRef([]);

  const [prevWork, setPrevWork] = useState(null);
  const lastIndexRef = useRef(activeIndex);
  const [sliderStyle, setSliderStyle] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const work = works[activeIndex] || works[0];

  // Track previous work for seamless banner wipe transitions
  useEffect(() => {
    if (lastIndexRef.current !== activeIndex) {
      setPrevWork(works[lastIndexRef.current] || null);
      lastIndexRef.current = activeIndex;
    }
  }, [activeIndex, works]);

  // Measure & slide active indicator cleanly across responsive grid/row layouts
  useLayoutEffect(() => {
    const updateSlider = () => {
      const container = tablistRef.current;
      const activeBtn = tabRefs.current[activeIndex];
      if (!container || !activeBtn) return;
      setSliderStyle({
        x: activeBtn.offsetLeft,
        y: activeBtn.offsetTop,
        width: activeBtn.offsetWidth,
        height: activeBtn.offsetHeight,
        ready: true,
      });
    };

    updateSlider();
    const ro = new ResizeObserver(updateSlider);
    if (tablistRef.current) ro.observe(tablistRef.current);
    return () => ro.disconnect();
  }, [activeIndex, works.length]);

  // Kinetic entrance & world-switch choreography (always cleans up via gsap.context)
  useEffect(() => {
    if (reducedMotion || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (incomingBannerRef.current) {
        gsap.fromTo(
          incomingBannerRef.current,
          { clipPath: "inset(0 0 0 18%)", scale: 1.07 },
          {
            clipPath: "inset(0 0 0 0%)",
            scale: 1,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "clipPath,transform",
          }
        );
      }

      gsap.fromTo(
        "[data-hero-anim='meta']",
        { y: 14, skewY: 1.5 },
        {
          y: 0,
          skewY: 0,
          duration: 0.58,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        "[data-hero-anim='title']",
        { clipPath: "inset(0 0 100% 0)", y: 26, skewY: 2.5 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          skewY: 0,
          duration: 0.72,
          ease: "power4.out",
          clearProps: "clipPath,transform",
        }
      );

      gsap.fromTo(
        "[data-hero-anim='jp']",
        { x: -16, filter: "blur(4px)" },
        {
          x: 0,
          filter: "blur(0px)",
          duration: 0.62,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,filter",
        }
      );

      gsap.fromTo(
        "[data-hero-anim='quote']",
        { y: 16, filter: "blur(3px)" },
        {
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "transform,filter",
        }
      );

      gsap.fromTo(
        "[data-hero-anim='poster']",
        { y: 22, scale: 0.94, rotateZ: -1.5 },
        {
          y: 0,
          scale: 1,
          rotateZ: 0,
          duration: 0.78,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { x: 28 },
          { x: 0, duration: 0.9, ease: "power3.out", clearProps: "transform" }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  // Interactive cursor depth/tilt on banner parallax, focal poster, and magnetic CTA
  useEffect(() => {
    const fineDesktop =
      !reducedMotion &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.innerWidth >= 1024;

    if (!fineDesktop || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const bxTo = bannerWrapRef.current
        ? gsap.quickTo(bannerWrapRef.current, "x", { duration: 0.85, ease: "power3.out" })
        : null;
      const byTo = bannerWrapRef.current
        ? gsap.quickTo(bannerWrapRef.current, "y", { duration: 0.85, ease: "power3.out" })
        : null;
      const wxTo = watermarkRef.current
        ? gsap.quickTo(watermarkRef.current, "x", { duration: 1.0, ease: "power3.out" })
        : null;

      const rxTo = posterTiltRef.current
        ? gsap.quickTo(posterTiltRef.current, "rotateX", { duration: 0.45, ease: "power3.out" })
        : null;
      const ryTo = posterTiltRef.current
        ? gsap.quickTo(posterTiltRef.current, "rotateY", { duration: 0.45, ease: "power3.out" })
        : null;
      const pxTo = posterTiltRef.current
        ? gsap.quickTo(posterTiltRef.current, "x", { duration: 0.55, ease: "power3.out" })
        : null;
      const pyTo = posterTiltRef.current
        ? gsap.quickTo(posterTiltRef.current, "y", { duration: 0.55, ease: "power3.out" })
        : null;

      const ctaXTo = ctaRef.current
        ? gsap.quickTo(ctaRef.current, "x", { duration: 0.35, ease: "power3.out" })
        : null;
      const ctaYTo = ctaRef.current
        ? gsap.quickTo(ctaRef.current, "y", { duration: 0.35, ease: "power3.out" })
        : null;

      const onStageMove = (e) => {
        const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;

        bxTo?.(-nx * 24);
        byTo?.(-ny * 16);
        wxTo?.(nx * 36);

        rxTo?.(-ny * 11);
        ryTo?.(nx * 13);
        pxTo?.(nx * 14);
        pyTo?.(ny * 10);

        if (posterGlareRef.current) {
          const gx = 50 + nx * 70;
          const gy = 50 + ny * 70;
          posterGlareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22) 0%, transparent 62%)`;
        }
      };

      const onStageLeave = () => {
        bxTo?.(0);
        byTo?.(0);
        wxTo?.(0);
        rxTo?.(0);
        ryTo?.(0);
        pxTo?.(0);
        pyTo?.(0);
      };

      const onCtaMove = (e) => {
        if (!ctaRef.current) return;
        const rect = ctaRef.current.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        ctaXTo?.(dx);
        ctaYTo?.(dy);
      };

      const onCtaLeave = () => {
        ctaXTo?.(0);
        ctaYTo?.(0);
      };

      const stageEl = rootRef.current;
      const ctaEl = ctaRef.current;
      stageEl.addEventListener("pointermove", onStageMove, { passive: true });
      stageEl.addEventListener("pointerleave", onStageLeave);
      ctaEl?.addEventListener("pointermove", onCtaMove, { passive: true });
      ctaEl?.addEventListener("pointerleave", onCtaLeave);

      return () => {
        stageEl.removeEventListener("pointermove", onStageMove);
        stageEl.removeEventListener("pointerleave", onStageLeave);
        ctaEl?.removeEventListener("pointermove", onCtaMove);
        ctaEl?.removeEventListener("pointerleave", onCtaLeave);
      };
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      style={{
        "--world-accent": work.accent,
        "--world-glow": work.glow,
      }}
      className={`relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#08090c] px-5 pt-5 pb-6 sm:px-10 sm:pt-7 sm:pb-8 ${
        reducedMotion ? "reduced-motion" : ""
      }`}
    >
      {/* Full-Brightness Widescreen Banner Backdrop with Continuous Breathe & Parallax */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div ref={bannerWrapRef} className="absolute -inset-6 will-change-transform">
          {prevWork && prevWork.id !== work.id && (
            <div className="cinema-breathe absolute inset-0">
              <ArtworkPlate
                key={`prev-banner-${prevWork.id}`}
                work={prevWork}
                variant="banner"
                eager
                className="h-full w-full object-cover object-center brightness-105 contrast-105 saturate-110"
              />
            </div>
          )}

          <div ref={incomingBannerRef} key={`banner-wrap-${work.id}`} className="absolute inset-0">
            <div className="cinema-breathe h-full w-full">
              <ArtworkPlate
                key={`banner-${work.id}`}
                work={work}
                variant="banner"
                eager
                className="h-full w-full object-cover object-center brightness-105 contrast-105 saturate-115"
              />
            </div>
          </div>
        </div>

        {/* Directional Edge Scrims — keep key art blazing while guaranteeing crisp text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(8,9,12,0.90) 0%, rgba(8,9,12,0.58) 44%, rgba(8,9,12,0.10) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,9,12,0.42) 0%, rgba(8,9,12,0.04) 36%, rgba(8,9,12,0.88) 100%)",
          }}
        />
        {/* Dynamic Signature Aura */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 78% 36%, ${work.glow} 0%, transparent 52%)`,
          }}
        />
      </div>

      {/* Giant Ambient Bilingual Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-2%] z-[5] hidden -translate-y-1/2 select-none lg:block"
      >
        <span
          className="font-jp block text-[11rem] leading-none font-bold tracking-widest opacity-[0.07] transition-colors duration-500"
          style={{ color: work.accent }}
        >
          {work.titleNative}
        </span>
      </div>

      {/* Single Shared WebGL Anime-Specific Particle & Shader Layer */}
      <WebGLAtmosphere
        accentHex={work.accent}
        variant={work.shaderVariant}
        reducedMotion={reducedMotion}
      />

      {/* Top Exhibition Chrome */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-between border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2.5 w-2.5 transition-colors duration-300"
            style={{ backgroundColor: work.accent, boxShadow: `0 0 14px ${work.accent}` }}
          />
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.22em] text-[#f7f5f0]">
            KENSEI // EXHIBITION
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#d6d1c8] sm:inline">
            {work.chapter} / 0{works.length} · {dataSource.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={onToggleMotion}
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-[#08090c]/75 px-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#f7f5f0] backdrop-blur-md hover:border-white/55"
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: work.accent }} />
            <span>{reducedMotion ? "Motion: Off" : "Shader: On"}</span>
          </button>
        </div>
      </header>

      {/* Main Kinetic Bilingual Hero Stage */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-10">
        <div key={`copy-${work.id}`} className="space-y-5 lg:col-span-8">
          <div data-hero-anim="meta" className="flex flex-wrap items-center gap-3">
            <span
              className="border px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm"
              style={{
                borderColor: work.accent,
                color: work.accent,
                backgroundColor: "rgba(8, 9, 12, 0.55)",
              }}
            >
              {work.arcTagline}
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#e8e3da]">
              {work.studio} · {work.year}
            </span>
          </div>

          <div className="space-y-2 overflow-hidden">
            <h1
              data-hero-anim="title"
              className={`${work.typeClass} text-5xl leading-[0.94] text-[#f7f5f0] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)] sm:text-7xl xl:text-[5.25rem]`}
            >
              {work.titleEnglish}
            </h1>
            <p
              data-hero-anim="jp"
              className="font-jp text-lg tracking-[0.22em] sm:text-2xl"
              style={{ color: work.accent }}
            >
              {work.titleNative}
            </p>
          </div>

          <p
            data-hero-anim="quote"
            className="max-w-xl text-base leading-relaxed text-[#ede9e0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-lg"
          >
            {work.quote}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              ref={ctaRef}
              type="button"
              className="cta-sweep inline-flex min-h-[48px] items-center gap-3 px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#08090c]"
              style={{
                backgroundColor: work.accent,
                boxShadow: `0 12px 34px -8px ${work.glow}`,
              }}
            >
              <span className="relative z-10">Enter Chapter {work.chapter}</span>
              <ArrowRight className="cta-arrow relative z-10 h-4 w-4" />
            </button>
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#d6d1c8]">
              Dir. {work.director}
            </span>
          </div>
        </div>

        {/* Interactive Cursor-Tilted Focal Key Art Inset */}
        <div className="poster-perspective hidden justify-end lg:col-span-4 lg:flex">
          <div
            ref={posterTiltRef}
            key={`poster-${work.id}`}
            data-hero-anim="poster"
            className="keyart-frame relative aspect-[3/4] w-full max-w-[300px] overflow-hidden border-2 bg-[#111318] will-change-transform"
            style={{
              borderColor: work.accent,
              boxShadow: `0 26px 68px -12px ${work.glow}`,
              transformStyle: "preserve-3d",
            }}
          >
            <ArtworkPlate
              key={`cover-${work.id}`}
              work={work}
              variant="cover"
              eager
              className="keyart-zoom h-full w-full object-cover object-center"
            />
            <div
              ref={posterGlareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            />
          </div>
        </div>
      </div>

      {/* Kinetic Anime Switcher Bar with Gliding Active Indicator */}
      <footer className="relative z-20 mx-auto w-full max-w-[1380px] border-t border-white/15 pt-4">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Select anime exhibition world"
          className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {sliderStyle.ready && (
            <div
              aria-hidden="true"
              className="tab-slider-indicator pointer-events-none absolute top-0 left-0 z-10 border bg-[#111318]/45"
              style={{
                width: `${sliderStyle.width}px`,
                height: `${sliderStyle.height}px`,
                transform: `translate3d(${sliderStyle.x}px, ${sliderStyle.y}px, 0)`,
                borderColor: work.accent,
                boxShadow: `inset 0 -3px 0 0 ${work.accent}, 0 8px 24px -8px ${work.glow}`,
              }}
            />
          )}

          {works.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectWork(idx)}
                className={`btn-tactile relative z-20 flex min-h-[48px] items-center justify-between gap-2 border px-3.5 py-2 text-left backdrop-blur-md ${
                  active
                    ? "border-transparent bg-transparent text-[#f7f5f0]"
                    : "border-white/15 bg-[#08090c]/65 text-[#cbc6bd] hover:border-white/35 hover:text-[#f7f5f0]"
                }`}
              >
                <div className="min-w-0">
                  <div
                    className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200"
                    style={{ color: active ? item.accent : "#a8a39b" }}
                  >
                    {item.chapter} · {item.year}
                  </div>
                  <div className="truncate text-xs font-semibold tracking-wide text-[#f7f5f0] sm:text-[13px]">
                    {item.shortLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </footer>
    </section>
  );
}
