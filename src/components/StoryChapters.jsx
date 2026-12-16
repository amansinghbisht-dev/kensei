import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Film, Sparkles } from "lucide-react";
import ArtworkPlate from "./ArtworkPlate";

gsap.registerPlugin(ScrollTrigger);

export default function StoryChapters({
  works,
  activeChapterIndex,
  onActiveChapterChange,
  onInspectDossier,
  onSyncPortal,
  reducedMotion,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray("[data-chapter-band]");

      chapters.forEach((chapterEl, idx) => {
        ScrollTrigger.create({
          trigger: chapterEl,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => onActiveChapterChange(idx),
          onEnterBack: () => onActiveChapterChange(idx),
        });

        if (reducedMotion) return;

        const plate = chapterEl.querySelector("[data-chapter-plate]");
        const parallaxImg = chapterEl.querySelector("[data-chapter-parallax]");

        if (plate) {
          gsap.fromTo(
            plate,
            { clipPath: "inset(6% 0% 6% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.85,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: chapterEl,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        if (parallaxImg) {
          gsap.fromTo(
            parallaxImg,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: chapterEl,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onActiveChapterChange, reducedMotion, works.length]);

  return (
    <div ref={containerRef} className="relative z-20 bg-[#08090c]">
      {works.map((work, idx) => {
        const isCurrent = idx === activeChapterIndex;
        const isReversed = idx % 2 === 1;

        return (
          <section
            key={work.id}
            id={`chapter-${work.chapter}`}
            data-chapter-band={work.chapter}
            aria-labelledby={`chapter-heading-${work.chapter}`}
            className="relative border-b border-white/15 px-5 py-20 sm:px-10 sm:py-28"
          >
            {/* Subtle per-chapter atmospheric glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background: `radial-gradient(circle at ${isReversed ? "22%" : "78%"} 45%, ${work.glow} 0%, transparent 54%)`,
              }}
            />

            <div className="relative mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Visual Plate Column */}
              <div
                className={`lg:col-span-7 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div
                  data-chapter-plate
                  onClick={() => onInspectDossier(work)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onInspectDossier(work);
                    }
                  }}
                  data-cursor="inspect"
                  aria-label={`Inspect ${work.titleEnglish} exhibition dossier`}
                  className="keyart-frame group relative aspect-[16/10] w-full cursor-pointer overflow-hidden border bg-[#111318] transition-colors duration-300"
                  style={{
                    borderColor: isCurrent ? work.accent : "rgba(247,245,240,0.18)",
                    boxShadow: isCurrent ? `0 24px 64px -18px ${work.glow}` : "none",
                  }}
                >
                  <div data-chapter-parallax className="h-[112%] w-full -translate-y-[6%]">
                    <ArtworkPlate
                      work={work}
                      variant="banner"
                      className="keyart-zoom h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Subtle bottom scrim inside plate for clean index tag */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(8,9,12,0.08) 0%, rgba(8,9,12,0.02) 55%, rgba(8,9,12,0.82) 100%)",
                    }}
                  />

                  <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#f7f5f0]">
                      {work.keySequence}
                    </span>
                    <span
                      className="shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]"
                      style={{
                        borderColor: work.accent,
                        color: work.accent,
                        backgroundColor: "rgba(8,9,12,0.78)",
                      }}
                    >
                      ACT {work.chapter}
                    </span>
                  </div>
                </div>
              </div>

              {/* Editorial Dossier Column */}
              <div
                className={`space-y-6 lg:col-span-5 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em]"
                    style={{ color: work.accent }}
                  >
                    CHAPTER {work.chapter} // {work.studio}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#b3aea6]">
                    {work.year} · {work.format}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2
                    id={`chapter-heading-${work.chapter}`}
                    className={`${work.typeClass} text-4xl leading-[0.96] text-[#f7f5f0] sm:text-5xl`}
                  >
                    {work.titleEnglish}
                  </h2>
                  <p
                    className="font-jp text-lg tracking-[0.2em]"
                    style={{ color: work.accent }}
                  >
                    {work.titleNative}
                  </p>
                </div>

                <p className="text-base leading-relaxed text-[#e6e1d8]">
                  {work.craftNote}
                </p>

                {/* Technical & Character Metadata Grid */}
                <div className="grid grid-cols-1 gap-3 border-y border-white/15 py-4 sm:grid-cols-2">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                      Director & Score
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#f7f5f0]">
                      {work.director} · {work.averageScore}%
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                      Technique
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#f7f5f0]">
                      {work.technicalSpec}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {work.characters.map((char) => (
                    <span
                      key={char}
                      className="border border-white/15 bg-[#111318] px-3 py-1 font-mono-tech text-[11px] tracking-[0.12em] text-[#e6e1d8]"
                    >
                      {char}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onInspectDossier(work)}
                    data-cursor="inspect"
                    className="cta-sweep inline-flex min-h-[44px] items-center gap-2.5 px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#08090c]"
                    style={{ backgroundColor: work.accent }}
                  >
                    <Film className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">Inspect Dossier</span>
                    <ArrowUpRight className="cta-arrow relative z-10 h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSyncPortal(idx)}
                    data-cursor="magnetic"
                    className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-[#111318] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#f7f5f0] hover:border-white/60"
                  >
                    <Sparkles className="h-3.5 w-3.5" style={{ color: work.accent }} />
                    <span>Set Portal World</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
