import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Command, Search, Sparkles, X } from "lucide-react";

/**
 * High-frequency keyboard palette (Ctrl+K / Cmd+K).
 * Follows emil-design-eng Frequency Gate: opens & closes instantaneously with zero delay.
 */
export default function CommandPalette({
  isOpen,
  onClose,
  works,
  onJumpToSection,
  onInspectDossier,
  onToggleMotion,
  reducedMotion,
}) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const items = useMemo(() => {
    const chapterItems = works.map((work, idx) => ({
      id: `chapter-${work.id}`,
      label: `${work.chapter} · ${work.titleEnglish}`,
      sublabel: `${work.studio} · ${work.year} · ${work.titleNative}`,
      accent: work.accent,
      action: () => {
        onClose();
        onJumpToSection(`chapter-${work.chapter}`, idx);
      },
    }));

    const dossierItems = works.map((work) => ({
      id: `dossier-${work.id}`,
      label: `Inspect Dossier: ${work.shortLabel}`,
      sublabel: work.keySequence,
      accent: work.accent,
      action: () => {
        onClose();
        onInspectDossier(work);
      },
    }));

    const utilityItems = [
      {
        id: "util-portal",
        label: "Jump to Full-Bleed Portal",
        sublabel: "Section 00 // Top Stage",
        accent: "#f7f5f0",
        action: () => {
          onClose();
          onJumpToSection("portal-hero");
        },
      },
      {
        id: "util-archive",
        label: "Jump to Contact Sheet Trail",
        sublabel: "Interactive 21st.dev Key Visual Archive",
        accent: "#f7f5f0",
        action: () => {
          onClose();
          onJumpToSection("contact-sheet");
        },
      },
      {
        id: "util-motion",
        label: reducedMotion ? "Enable Shaders & Motion" : "Enable Reduced Motion Mode",
        sublabel: "Toggle WebGL & GSAP choreography",
        accent: "#f7f5f0",
        action: () => {
          onToggleMotion();
          onClose();
        },
      },
    ];

    const all = [...chapterItems, ...dossierItems, ...utilityItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q)
    );
  }, [
    works,
    query,
    onClose,
    onJumpToSection,
    onInspectDossier,
    onToggleMotion,
    reducedMotion,
  ]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((prev) =>
          items.length ? (prev - 1 + items.length) % items.length : 0
        );
      } else if (e.key === "Enter" && items[selectedIdx]) {
        e.preventDefault();
        items[selectedIdx].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, items, selectedIdx, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Exhibition command palette"
    >
      <button
        type="button"
        aria-label="Close command palette backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#08090c]/75 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden border border-white/25 bg-[#0c0e13] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3">
          <Search className="h-4 w-4 text-[#b3aea6]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to anime chapter, studio, or dossier..."
            className="w-full bg-transparent text-sm text-[#f7f5f0] placeholder-[#8e8980] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-white/20 text-[#d6d1c8] hover:text-[#f7f5f0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono-tech text-xs uppercase tracking-[0.18em] text-[#b3aea6]">
              No matching exhibition chapter
            </div>
          ) : (
            items.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.action}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left ${
                    active ? "bg-[#1a1d26] text-[#f7f5f0]" : "text-[#d6d1c8]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 truncate text-sm font-medium">
                      <span
                        className="inline-block h-2 w-2 shrink-0"
                        style={{ backgroundColor: item.accent }}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>
                    <div className="truncate pl-4 font-mono-tech text-[11px] text-[#a8a39b]">
                      {item.sublabel}
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#b3aea6]" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/15 bg-[#08090c] px-4 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#b3aea6]">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" /> Up/Down · Enter to jump
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Esc to close
          </span>
        </div>
      </div>
    </div>
  );
}
