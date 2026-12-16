import { useEffect, useState } from "react";
import { EXHIBITION_WORKS_FALLBACK, fetchExhibitionWorks } from "./data/exhibitionWorks";
import HeroStage from "./components/HeroStage";

export default function App() {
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

  return (
    <main className="relative min-h-[100svh] bg-[#08090c] text-[#f7f5f0]">
      <HeroStage
        works={works}
        activeIndex={activeIndex}
        onSelectWork={setActiveIndex}
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
        dataSource={dataSource}
      />
    </main>
  );
}
