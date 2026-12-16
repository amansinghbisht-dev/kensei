import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Grid, Sparkles } from "lucide-react";
import ArtworkPlate from "./ArtworkPlate";

/**
 * Adapted from 21st.dev Phantom Image Trail (id: 26166, Hyperiux Vault).
 * Uses container-relative pointer coordinates, IntersectionObserver suspension,
 * KENSEI design tokens, and a static contact-sheet fallback for mobile & reduced-motion.
 */
export default function ArchiveContactSheet({
  works,
  activeAccent,
  onInspectDossier,
  reducedMotion,
}) {
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0, inside: false });
  const lastSpawnRef = useRef({ x: -9999, y: -9999 });
  const zIndexRef = useRef(1);
  const imgIdxRef = useRef(0);

  const [selectedStudio, setSelectedStudio] = useState("ALL");
  const [forceGrid, setForceGrid] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const showTrailMode = isDesktop && !reducedMotion && !forceGrid;

  const studios = useMemo(() => {
    const unique = Array.from(new Set(works.map((w) => w.studio)));
    return ["ALL", ...unique];
  }, [works]);

  const filteredWorks = useMemo(() => {
    if (selectedStudio === "ALL") return works;
    return works.filter((w) => w.studio === selectedStudio);
  }, [works, selectedStudio]);

  // Duplicate pool for smooth overlapping cursor trails
  const trailPool = useMemo(() => {
    if (filteredWorks.length === 0) return [];
    const list = [];
    for (let i = 0; i < 12; i += 1) {
      list.push(filteredWorks[i % filteredWorks.length]);
    }
    return list;
  }, [filteredWorks]);

  const spawnTrailCard = useCallback(
    (relX, relY) => {
      if (!trailPool.length) return;
      const el = imagesRef.current[imgIdxRef.current % trailPool.length];
      if (!el) return;

      const w = el.offsetWidth || 210;
      const h = el.offsetHeight || 280;
      const startRot = gsap.utils.random(-11, 11);
      const exitRot = gsap.utils.random(-8, 8);

      gsap.killTweensOf(el);
      gsap
        .timeline()
        .set(el, {
          opacity: 1,
          scale: 0.78,
          rotateZ: startRot,
          zIndex: zIndexRef.current,
          x: relX - w / 2,
          y: relY - h / 2,
        })
        .to(el, {
          opacity: 1,
          scale: 1,
          rotateZ: 0,
          duration: 0.34,
          ease: "power3.out",
        })
        .to(el, {
          opacity: 0,
          scale: 0.9,
          rotateZ: exitRot,
          duration: 0.55,
          delay: 0.16,
          ease: "power2.out",
        });

      zIndexRef.current += 1;
      imgIdxRef.current = (imgIdxRef.current + 1) % trailPool.length;
    },
    [trailPool]
  );

  useEffect(() => {
    const fineDesktop =
      !reducedMotion &&
      !forceGrid &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.innerWidth >= 1024;

    const container = containerRef.current;
    if (!fineDesktop || !container) return undefined;

    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    observer.observe(container);

    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        inside: true,
      };
    };

    const onLeave = () => {
      pointerRef.current.inside = false;
    };

    const tick = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      if (!isVisible || document.hidden || !pointerRef.current.inside) return;

      const { x, y } = pointerRef.current;
      const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);
      if (dist > 85) {
        spawnTrailCard(x, y);
        lastSpawnRef.current = { x, y };
      }
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      imagesRef.current.forEach((img) => {
        if (img) gsap.killTweensOf(img);
      });
    };
  }, [forceGrid, reducedMotion, spawnTrailCard]);

  return (
    <section
      id="contact-sheet"
      aria-labelledby="contact-sheet-heading"
      className="relative z-20 border-b border-white/15 bg-[#08090c] px-5 py-20 sm:px-10 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] space-y-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/15 pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <span
              className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: activeAccent }}
            >
              KEY VISUAL CONTACT SHEET // 21ST PHANTOM TRAIL
            </span>
            <h2
              id="contact-sheet-heading"
              className="type-avant text-3xl text-[#f7f5f0] sm:text-5xl"
            >
              Archival Plates & Studios
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {studios.map((studio) => {
              const active = selectedStudio === studio;
              return (
                <button
                  key={studio}
                  type="button"
                  onClick={() => setSelectedStudio(studio)}
                  data-cursor="magnetic"
                  className={`btn-tactile min-h-[44px] border px-3.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] ${
                    active
                      ? "bg-[#f7f5f0] text-[#08090c]"
                      : "border-white/20 bg-[#111318] text-[#d6d1c8] hover:border-white/50"
                  }`}
                  style={active ? { borderColor: activeAccent } : undefined}
                >
                  {studio}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setForceGrid((prev) => !prev)}
              data-cursor="magnetic"
              aria-pressed={forceGrid}
              className="btn-tactile hidden min-h-[44px] items-center gap-2 border border-white/25 bg-[#111318] px-3.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#f7f5f0] hover:border-white/55 lg:inline-flex"
            >
              {forceGrid ? <Sparkles className="h-3.5 w-3.5" /> : <Grid className="h-3.5 w-3.5" />}
              <span>{forceGrid ? "Trail Mode" : "Grid View"}</span>
            </button>
          </div>
        </div>

        {/* Interactive Cursor Trail Canvas (Desktop fine pointer when not Grid View / Reduced Motion) */}
        {showTrailMode ? (
          <div
            ref={containerRef}
            data-cursor="trail"
            className="relative flex h-[520px] w-full items-center justify-center overflow-hidden border border-white/15 bg-[#0c0e13]"
          >
            <div className="pointer-events-none z-0 max-w-2xl px-8 text-center select-none">
              <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#b3aea6]">
                MOVE CURSOR ACROSS THE STAGE TO SPAWN KEY VISUALS
              </p>
              <p className="type-serif-epic mt-3 text-5xl text-[#f7f5f0]/20">
                Six Studios · One Living Archive
              </p>
            </div>

            {trailPool.map((item, idx) => (
              <div
                key={`trail-${item.id}-${idx}`}
                ref={(el) => {
                  imagesRef.current[idx] = el;
                }}
                className="pointer-events-none absolute top-0 left-0 aspect-[3/4] w-[200px] overflow-hidden border bg-[#111318] opacity-0 will-change-transform"
                style={{
                  borderColor: item.accent,
                  boxShadow: `0 18px 42px -12px ${item.glow}`,
                }}
              >
                <ArtworkPlate
                  work={item}
                  variant="cover"
                  eager
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}

            {/* Quick interactive click targets at bottom of trail stage */}
            <div className="absolute right-4 bottom-4 left-4 z-20 flex flex-wrap items-center justify-center gap-2">
              {filteredWorks.map((item) => (
                <button
                  key={`trail-btn-${item.id}`}
                  type="button"
                  onClick={() => onInspectDossier(item)}
                  className="btn-tactile min-h-[44px] border border-white/20 bg-[#08090c]/85 px-3.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#f7f5f0] backdrop-blur-md hover:border-white/55"
                >
                  {item.chapter} · {item.shortLabel}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {filteredWorks.map((item) => (
              <button
                key={`sheet-${item.id}`}
                type="button"
                onClick={() => onInspectDossier(item)}
                data-cursor="inspect"
                className="keyart-frame group flex flex-col overflow-hidden border border-white/15 bg-[#111318] text-left transition-colors hover:border-white/45"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <ArtworkPlate
                    work={item}
                    variant="cover"
                    eager
                    className="keyart-zoom h-full w-full object-cover object-center"
                  />
                </div>
                <div className="w-full space-y-1 p-3">
                  <div
                    className="font-mono-tech text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: item.accent }}
                  >
                    ACT {item.chapter} · {item.studio}
                  </div>
                  <div className="truncate text-xs font-semibold text-[#f7f5f0]">
                    {item.shortLabel}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
