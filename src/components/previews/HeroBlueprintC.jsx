import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Play, SlidersHorizontal } from "lucide-react";
import WebGLAtmosphere from "../WebGLAtmosphere";
import ArtworkPlate from "../ArtworkPlate";

export default function HeroBlueprintC({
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
        "[data-hero-c='headline']",
        { y: 20 },
        { y: 0, duration: 0.75, stagger: 0.06, ease: "power3.out", clearProps: "transform" }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0a0b0d] px-5 pt-5 pb-24 sm:px-10 sm:pt-8 sm:pb-20"
    >
      <WebGLAtmosphere mode="horizon" accentHex={work.accent} reducedMotion={reducedMotion} />

      {/* Full-bleed Widescreen Backdrop Plate */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <ArtworkPlate
          work={work}
          eager
          className="h-full w-full scale-105 object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-[#0a0b0d]/55 to-[#0a0b0d]/75" />
      </div>

      {/* Minimalist Corner Chrome */}
      <header className="relative z-10 flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: work.accent }}
          />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#f2efe9]">
            CELLULOID HORIZON · {dataSource.toUpperCase()}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMotion}
          className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/20 bg-[#0a0b0d]/65 px-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#f2efe9] backdrop-blur-md hover:border-white/45"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" style={{ color: work.accent }} />
          <span>{reducedMotion ? "Reduced Motion" : "Cinema Shader"}</span>
        </button>
      </header>

      {/* Center-Bottom Proscenium Titling */}
      <div className="relative z-10 my-auto flex flex-col justify-end pt-20 pb-8">
        <div className="max-w-3xl space-y-4">
          <div data-hero-c="headline" className="flex flex-wrap items-center gap-3">
            <span
              className="border px-2.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.22em]"
              style={{ borderColor: work.accent, color: work.accent }}
            >
              ACT {work.chapter}
            </span>
            <span className="font-jp text-lg tracking-[0.22em] text-[#e2ddd5]">
              {work.titleNative}
            </span>
          </div>

          <h1
            data-hero-c="headline"
            className="font-display text-5xl leading-[0.94] font-normal tracking-tight text-[#f2efe9] sm:text-7xl lg:text-[5.25rem]"
          >
            {work.titleEnglish}
          </h1>

          <p data-hero-c="headline" className="max-w-xl text-sm leading-relaxed text-[#d4cfc6] sm:text-base">
            {work.curatorialNote}
          </p>

          <div data-hero-c="headline" className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              className="btn-tactile inline-flex min-h-[44px] items-center gap-3 px-6 py-3 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#0a0b0d]"
              style={{ backgroundColor: work.accent }}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Enter Screening</span>
            </button>
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#b9b4ac]">
              {work.studio} · {work.director} ({work.year})
            </span>
          </div>
        </div>
      </div>

      {/* Scrubbable Bottom Timeline Bar */}
      <footer className="relative z-10 border-t border-white/15 pt-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {works.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectWork(idx)}
                className={`btn-tactile flex min-h-[44px] flex-col justify-center border px-3 py-2 text-left transition-colors ${
                  active
                    ? "border-white/40 bg-white/10 text-[#f2efe9]"
                    : "border-white/10 bg-[#0a0b0d]/55 text-[#938f88] hover:border-white/25 hover:text-[#f2efe9]"
                }`}
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-widest">
                  {item.chapter} · {item.year}
                </span>
                <span className="truncate font-jp text-xs text-[#e2ddd5]">{item.titleNative}</span>
              </button>
            );
          })}
        </div>
      </footer>
    </section>
  );
}
