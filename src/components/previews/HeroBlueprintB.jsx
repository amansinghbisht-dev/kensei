import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Radio } from "lucide-react";
import WebGLAtmosphere from "../WebGLAtmosphere";
import ArtworkPlate from "../ArtworkPlate";

function formatTokyoTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "21:00:00";
  }
}

export default function HeroBlueprintB({
  works,
  activeIndex,
  onSelectWork,
  reducedMotion,
  onToggleMotion,
  dataSource,
}) {
  const rootRef = useRef(null);
  const [jstClock, setJstClock] = useState(formatTokyoTime);
  const work = works[activeIndex] || works[0];

  useEffect(() => {
    const id = setInterval(() => setJstClock(formatTokyoTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-b='stage']",
        { y: 14, scale: 1.02 },
        { y: 0, scale: 1, duration: 0.65, ease: "power2.out", clearProps: "transform" }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  return (
    <section
      ref={rootRef}
      className="relative grid min-h-[100svh] w-full grid-cols-1 overflow-hidden bg-[#0a0b0d] pb-24 lg:grid-cols-[360px_1fr] lg:pb-20"
    >
      <WebGLAtmosphere mode="grain" accentHex={work.accent} reducedMotion={reducedMotion} />

      {/* Left Telemetry Rail (30%) */}
      <aside className="relative z-10 flex flex-col justify-between border-b border-white/15 bg-[#0a0b0d]/85 p-6 backdrop-blur-sm lg:border-r lg:border-b-0 lg:p-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono-tech text-[11px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2 text-[#f2efe9]">
              <Radio className="h-3.5 w-3.5" style={{ color: work.accent }} />
              TOKYO {jstClock} JST
            </span>
            <button
              type="button"
              onClick={onToggleMotion}
              className="btn-tactile min-h-[44px] border border-white/15 px-3 text-[#b9b4ac] hover:border-white/40 hover:text-[#f2efe9]"
            >
              {reducedMotion ? "STATIC" : "SHADER"}
            </button>
          </div>

          <div className="space-y-2">
            <span
              className="inline-block font-mono-tech text-[11px] uppercase tracking-[0.22em]"
              style={{ color: work.accent }}
            >
              [ARCHIVE // {work.year}]
            </span>
            <h1 className="font-display text-4xl leading-none font-medium tracking-tight text-[#f2efe9]">
              {work.titleEnglish}
            </h1>
            <p className="font-jp text-base tracking-[0.18em] text-[#938f88]">
              {work.titleNative}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-y-3 border-y border-white/15 py-4 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
            <dt className="text-[#938f88]">Studio</dt>
            <dd className="text-right text-[#f2efe9]">{work.studio}</dd>
            <dt className="text-[#938f88]">Director</dt>
            <dd className="text-right text-[#f2efe9]">{work.director}</dd>
            <dt className="text-[#938f88]">Medium</dt>
            <dd className="text-right text-[#f2efe9]">{work.medium}</dd>
            <dt className="text-[#938f88]">Feed</dt>
            <dd className="text-right text-[#f2efe9]">{dataSource}</dd>
          </dl>
        </div>

        {/* Numbered Index Rail */}
        <nav aria-label="Vault reel selector" className="mt-6 space-y-1">
          {works.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectWork(idx)}
                className={`btn-tactile flex min-h-[44px] w-full items-center justify-between border px-3 text-left font-mono-tech text-xs tracking-wider ${
                  active
                    ? "border-white/30 bg-[#181b21] text-[#f2efe9]"
                    : "border-transparent text-[#938f88] hover:border-white/15 hover:text-[#f2efe9]"
                }`}
              >
                <span className="truncate">
                  [{item.chapter}] {item.titleEnglish}
                </span>
                <span className="ml-2 shrink-0 text-[10px]" style={{ color: active ? work.accent : "#938f88" }}>
                  {item.year}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right 70% Widescreen Proscenium */}
      <div className="relative z-10 flex flex-col justify-between p-6 lg:p-10">
        <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#938f88]">
          <span>SYS.EXHIBITION // CEL VAULT</span>
          <button
            type="button"
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-[#121418]/90 px-5 text-[#f2efe9] hover:border-white/50"
          >
            <span>Open Dossier</span>
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: work.accent }} />
          </button>
        </div>

        <div
          data-hero-b="stage"
          className="plate-frame relative my-6 aspect-[16/9] w-full overflow-hidden border border-white/20 bg-[#121418]"
        >
          <ArtworkPlate
            work={work}
            eager
            className="plate-zoom h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-white/10"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
          <p className="max-w-xl text-sm text-[#c4bfb6]">{work.curatorialNote}</p>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em]" style={{ color: work.accent }}>
            KEY // {work.accent}
          </span>
        </div>
      </div>
    </section>
  );
}
