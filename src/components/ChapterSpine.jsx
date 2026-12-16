export default function ChapterSpine({
  works,
  activeChapterIndex,
  onJumpToChapter,
}) {
  return (
    <nav
      aria-label="Chapter progress spine"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <button
        type="button"
        onClick={() => onJumpToChapter("portal-hero")}
        className="btn-tactile border border-white/15 bg-[#08090c]/85 px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#cbc6bd] backdrop-blur-md hover:border-white/50 hover:text-[#f7f5f0]"
      >
        00 · PORTAL
      </button>

      {works.map((work, idx) => {
        const active = idx === activeChapterIndex;
        return (
          <button
            key={work.id}
            type="button"
            onClick={() => onJumpToChapter(`chapter-${work.chapter}`)}
            aria-label={`Jump to chapter ${work.chapter}: ${work.shortLabel}`}
            aria-current={active ? "true" : undefined}
            className={`group btn-tactile flex items-center gap-2.5 border px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] backdrop-blur-md ${
              active
                ? "bg-[#111318]/95 text-[#f7f5f0]"
                : "border-white/15 bg-[#08090c]/80 text-[#b3aea6] hover:border-white/45 hover:text-[#f7f5f0]"
            }`}
            style={
              active
                ? {
                    borderColor: work.accent,
                    boxShadow: `0 0 18px -4px ${work.glow}`,
                  }
                : undefined
            }
          >
            <span className="hidden max-w-[110px] truncate group-hover:inline xl:inline">
              {work.shortLabel}
            </span>
            <span
              className="font-semibold"
              style={{ color: active ? work.accent : "#b3aea6" }}
            >
              {work.chapter}
            </span>
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onJumpToChapter("contact-sheet")}
        className="btn-tactile border border-white/15 bg-[#08090c]/85 px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#cbc6bd] backdrop-blur-md hover:border-white/50 hover:text-[#f7f5f0]"
      >
        ARCHIVE
      </button>
    </nav>
  );
}
