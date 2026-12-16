import { useEffect, useRef } from "react";
import { ArrowDown, Copy, ExternalLink, X } from "lucide-react";
import ArtworkPlate from "./ArtworkPlate";

export default function ChapterDossierDrawer({
  work,
  onClose,
  onJumpToChapter,
  onCopyLink,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!work) return undefined;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close dossier backdrop"
        onClick={onClose}
        className="drawer-backdrop fixed inset-0 bg-[#08090c]/80 backdrop-blur-sm"
      />

      {/* Slide-over Panel */}
      <aside
        className="drawer-panel relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/15 bg-[#0c0e13] p-6 sm:p-8"
        style={{ boxShadow: `-24px 0 70px -20px ${work.glow}` }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
          <div>
            <div
              className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: work.accent }}
            >
              CHAPTER {work.chapter} // PRODUCTION DOSSIER
            </div>
            <h2
              id="dossier-drawer-title"
              className={`${work.typeClass} mt-1.5 text-3xl text-[#f7f5f0] sm:text-4xl`}
            >
              {work.titleEnglish}
            </h2>
            <p className="font-jp mt-1 text-base tracking-[0.2em]" style={{ color: work.accent }}>
              {work.titleNative}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="btn-tactile inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 bg-[#111318] text-[#f7f5f0] hover:border-white/55"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Cover + Quick Specs */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
            <div
              className="aspect-[3/4] overflow-hidden border bg-[#111318] sm:col-span-5"
              style={{ borderColor: work.accent }}
            >
              <ArtworkPlate
                work={work}
                variant="cover"
                eager
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="space-y-4 sm:col-span-7">
              <div className="grid grid-cols-2 gap-3 border-b border-white/15 pb-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                    Studio
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#f7f5f0]">{work.studio}</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                    Director
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#f7f5f0]">{work.director}</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                    Premiere
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#f7f5f0]">
                    {work.season} {work.year}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                    AniList Score
                  </div>
                  <div className="mt-1 text-sm font-semibold" style={{ color: work.accent }}>
                    {work.averageScore}%
                  </div>
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                  Key Sequence
                </div>
                <div className="mt-1 text-sm font-medium text-[#f7f5f0]">{work.keySequence}</div>
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
                  Genres
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {work.genres.map((genre) => (
                    <span
                      key={genre}
                      className="border border-white/15 bg-[#111318] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#e6e1d8]"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Craft Analysis */}
          <div className="space-y-2 border border-white/15 bg-[#111318] p-4">
            <div
              className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: work.accent }}
            >
              CINEMATOGRAPHY & COMPOSITING NOTE
            </div>
            <p className="text-sm leading-relaxed text-[#e6e1d8]">{work.craftNote}</p>
            <div className="pt-2 font-mono-tech text-[11px] text-[#b3aea6]">
              SPEC: {work.technicalSpec}
            </div>
          </div>

          {/* Featured Characters */}
          <div className="space-y-2">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
              Featured Cast
            </div>
            <div className="flex flex-wrap gap-2">
              {work.characters.map((c) => (
                <span
                  key={c}
                  className="border border-white/20 bg-[#111318] px-3 py-1.5 text-xs font-medium text-[#f7f5f0]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToChapter(`chapter-${work.chapter}`);
            }}
            className="cta-sweep inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#08090c]"
            style={{ backgroundColor: work.accent }}
          >
            <ArrowDown className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Scroll to Act {work.chapter}</span>
          </button>

          <button
            type="button"
            onClick={() => onCopyLink(work)}
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-[#111318] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#f7f5f0] hover:border-white/55"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy Link</span>
          </button>

          {work.siteUrl && (
            <a
              href={work.siteUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/20 bg-transparent px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#d6d1c8] hover:border-white/50 hover:text-[#f7f5f0]"
            >
              <span>AniList</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
