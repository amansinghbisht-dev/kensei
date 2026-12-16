import { ArrowUp } from "lucide-react";

export default function ExhibitionFooter({
  activeAccent,
  dataSource,
  onBackToTop,
  onOpenPalette,
}) {
  return (
    <footer className="relative z-20 bg-[#08090c] px-5 py-12 sm:px-10">
      <div className="mx-auto flex w-full max-w-[1380px] flex-col justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2"
              style={{ backgroundColor: activeAccent }}
            />
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#f7f5f0]">
              KENSEI // MODERN ANIME CINEMA EXHIBITION
            </span>
          </div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#b3aea6]">
            Data & Key Visuals via AniList GraphQL ({dataSource}) · Trail adapted from 21st.dev
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            className="btn-tactile min-h-[44px] border border-white/20 bg-[#111318] px-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e6e1d8] hover:border-white/50"
          >
            Ctrl+K Index
          </button>
          <button
            type="button"
            onClick={onBackToTop}
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-[#111318] px-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#f7f5f0] hover:border-white/55"
          >
            <ArrowUp className="h-3.5 w-3.5" style={{ color: activeAccent }} />
            <span>Back to Portal</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
