import { useEffect, useState } from "react";
import { EXHIBITION_WORKS_FALLBACK, fetchExhibitionWorks } from "./data/exhibitionWorks";
import HeroBlueprintA from "./components/previews/HeroBlueprintA";
import HeroBlueprintB from "./components/previews/HeroBlueprintB";
import HeroBlueprintC from "./components/previews/HeroBlueprintC";

const BLUEPRINTS = [
  { id: "A", label: "A · MA Ink" },
  { id: "B", label: "B · Cel Vault" },
  { id: "C", label: "C · Horizon" },
];

export default function App() {
  const [blueprint, setBlueprint] = useState("A");
  const [works, setWorks] = useState(EXHIBITION_WORKS_FALLBACK);
  const [dataSource, setDataSource] = useState("fallback");
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchExhibitionWorks(controller.signal).then(({ works: loaded, source }) => {
      setWorks(loaded);
      setDataSource(source);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const sharedProps = {
    works,
    activeIndex,
    onSelectWork: setActiveIndex,
    reducedMotion,
    onToggleMotion: () => setReducedMotion((prev) => !prev),
    dataSource,
  };

  return (
    <main className="relative min-h-[100svh] bg-[#0a0b0d] text-[#f2efe9]">
      {blueprint === "A" && <HeroBlueprintA key="blueprint-A" {...sharedProps} />}
      {blueprint === "B" && <HeroBlueprintB key="blueprint-B" {...sharedProps} />}
      {blueprint === "C" && <HeroBlueprintC key="blueprint-C" {...sharedProps} />}

      {/* Floating Blueprint Preview Switcher */}
      <div
        role="region"
        aria-label="Hero blueprint preview switcher"
        className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 border border-white/20 bg-[#0a0b0d]/90 p-1 shadow-2xl backdrop-blur-md"
      >
        <span className="hidden px-2.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#938f88] sm:inline">
          Preview
        </span>
        {BLUEPRINTS.map((item) => {
          const active = blueprint === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setBlueprint(item.id)}
              className={`btn-tactile min-h-[44px] px-3.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] whitespace-nowrap ${
                active
                  ? "bg-[#d94126] text-[#f2efe9]"
                  : "text-[#c4bfb6] hover:bg-white/10 hover:text-[#f2efe9]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </main>
  );
}
