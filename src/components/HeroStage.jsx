import { useEffect, useRef } from "react";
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
  const work = works[activeIndex] || works[0];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-anim='text']",
        { y: 18 },
        {
          y: 0,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        "[data-hero-anim='poster']",
        { y: 16, scale: 0.97 },
        {
          y: 0,
          scale: 1,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  return (
    <section
      ref={rootRef}
      style={{
        "--world-accent": work.accent,
        "--world-glow": work.glow,
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#08090c] px-5 pt-5 pb-6 sm:px-10 sm:pt-7 sm:pb-8"
    >
      {/* Full-Brightness Widescreen Banner Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <ArtworkPlate
          key={`banner-${work.id}`}
          work={work}
          variant="banner"
          eager
          className="h-full w-full object-cover object-center brightness-105 contrast-105 saturate-110"
        />
        {/* Directional Edge Scrims — keeps upper-right artwork blazing while anchoring text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(95deg, rgba(8,9,12,0.90) 0%, rgba(8,9,12,0.62) 44%, rgba(8,9,12,0.12) 100%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(8,9,12,0.45) 0%, rgba(8,9,12,0.05) 36%, rgba(8,9,12,0.88) 100%)`,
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

      {/* Single Shared WebGL Atmospheric Particle Layer */}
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

      {/* Main Bilingual Hero Stage */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-5 lg:col-span-8">
          <div data-hero-anim="text" className="flex flex-wrap items-center gap-3">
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

          <div data-hero-anim="text" className="space-y-2">
            <h1
              className={`${work.typeClass} text-5xl leading-[0.94] text-[#f7f5f0] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)] sm:text-7xl xl:text-[5.25rem]`}
            >
              {work.titleEnglish}
            </h1>
            <p
              className="font-jp text-lg tracking-[0.22em] sm:text-2xl"
              style={{ color: work.accent }}
            >
              {work.titleNative}
            </p>
          </div>

          <p
            data-hero-anim="text"
            className="max-w-xl text-base leading-relaxed text-[#ede9e0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-lg"
          >
            {work.quote}
          </p>

          <div data-hero-anim="text" className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              className="btn-tactile inline-flex min-h-[48px] items-center gap-3 px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#08090c]"
              style={{
                backgroundColor: work.accent,
                boxShadow: `0 12px 34px -8px ${work.glow}`,
              }}
            >
              <span>Enter Chapter {work.chapter}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#d6d1c8]">
              Dir. {work.director}
            </span>
          </div>
        </div>

        {/* Crisp Framed Key Art Inset (Desktop & Tablet Landscape) */}
        <div className="hidden justify-end lg:col-span-4 lg:flex">
          <div
            data-hero-anim="poster"
            className="keyart-frame relative aspect-[3/4] w-full max-w-[300px] overflow-hidden border-2 bg-[#111318]"
            style={{
              borderColor: work.accent,
              boxShadow: `0 24px 64px -14px ${work.glow}`,
            }}
          >
            <ArtworkPlate
              key={`cover-${work.id}`}
              work={work}
              variant="cover"
              eager
              className="keyart-zoom h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Readable Interactive Anime Switcher Pills */}
      <footer className="relative z-20 mx-auto w-full max-w-[1380px] border-t border-white/15 pt-4">
        <div
          role="tablist"
          aria-label="Select anime exhibition world"
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {works.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectWork(idx)}
                className={`btn-tactile flex min-h-[48px] items-center justify-between gap-2 border px-3.5 py-2 text-left backdrop-blur-md ${
                  active
                    ? "bg-[#111318]/90 text-[#f7f5f0]"
                    : "border-white/15 bg-[#08090c]/65 text-[#cbc6bd] hover:border-white/35 hover:text-[#f7f5f0]"
                }`}
                style={
                  active
                    ? {
                        borderColor: item.accent,
                        boxShadow: `inset 0 -3px 0 0 ${item.accent}, 0 8px 24px -8px ${item.glow}`,
                      }
                    : undefined
                }
              >
                <div className="min-w-0">
                  <div
                    className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]"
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
