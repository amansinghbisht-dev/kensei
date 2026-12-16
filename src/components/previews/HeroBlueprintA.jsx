import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import WebGLAtmosphere from "../WebGLAtmosphere";
import ArtworkPlate from "../ArtworkPlate";

export default function HeroBlueprintA({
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
        "[data-hero-a='plate']",
        { clipPath: "inset(0 0 12% 0)", scale: 1.04 },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "clipPath,transform",
        }
      );
      gsap.fromTo(
        "[data-hero-a='type']",
        { y: 18 },
        {
          y: 0,
          duration: 0.75,
          stagger: 0.07,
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
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0a0b0d] px-5 pt-5 pb-24 sm:px-10 sm:pt-7 sm:pb-20"
    >
      <WebGLAtmosphere mode="ink" accentHex={work.accent} reducedMotion={reducedMotion} />

      {/* Top Editorial Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-jp text-lg tracking-widest text-[#f2efe9]">間</span>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#938f88]">
            MA // ANIME ARCHIVE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#938f88] sm:inline">
            {work.chapter} / 0{works.length} · {dataSource.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={onToggleMotion}
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/15 bg-[#121418]/80 px-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#f2efe9] hover:border-white/35"
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: work.accent }} />
            <span>{reducedMotion ? "Motion: Off" : "Motion: On"}</span>
          </button>
        </div>
      </header>

      {/* Main Negative-Space Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex items-start gap-6 lg:col-span-5">
          <p
            data-hero-a="type"
            className="vertical-jp font-jp shrink-0 border-l border-white/15 pl-3 text-base tracking-[0.3em] text-[#938f88] sm:text-lg"
          >
            {work.titleNative}
          </p>

          <div className="space-y-5">
            <p
              data-hero-a="type"
              className="font-mono-tech text-[11px] uppercase tracking-[0.24em]"
              style={{ color: work.accent }}
            >
              {work.studio} · {work.year}
            </p>
            <h1
              data-hero-a="type"
              className="font-display text-4xl leading-[0.98] font-normal tracking-tight text-[#f2efe9] sm:text-6xl xl:text-[4.25rem]"
            >
              {work.titleEnglish}
            </h1>
            <p
              data-hero-a="type"
              className="max-w-md text-sm leading-relaxed text-[#b9b4ac] sm:text-base"
            >
              {work.curatorialNote}
            </p>
            <div data-hero-a="type" className="pt-2">
              <button
                type="button"
                className="btn-tactile inline-flex min-h-[44px] items-center gap-3 border px-6 py-3 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#f2efe9] hover:bg-white/5"
                style={{ borderColor: work.accent }}
              >
                <span>Enter Exhibition</span>
                <ArrowRight className="h-4 w-4" style={{ color: work.accent }} />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            data-hero-a="plate"
            className="plate-frame relative aspect-[16/9] w-full overflow-hidden border border-white/15 bg-[#121418]"
          >
            <ArtworkPlate
              work={work}
              eager
              className="plate-zoom h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0b0d]/55 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Bottom Quiet Chapter Strip */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#938f88]">
          Dir. {work.director} — {work.medium}
        </span>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Featured works">
          {works.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectWork(idx)}
                className={`btn-tactile min-h-[44px] min-w-[44px] px-3 font-mono-tech text-xs tracking-wider ${
                  active
                    ? "border border-white/30 bg-[#181b21] text-[#f2efe9]"
                    : "border border-transparent text-[#938f88] hover:text-[#f2efe9]"
                }`}
              >
                {item.chapter}
              </button>
            );
          })}
        </div>
      </footer>
    </section>
  );
}
