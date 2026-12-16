import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { EXHIBITION_WORKS_FALLBACK, fetchExhibitionWorks } from "./data/exhibitionWorks";
import WebGLAtmosphere from "./components/WebGLAtmosphere";
import HeroStage from "./components/HeroStage";
import VelocityMarquee from "./components/VelocityMarquee";
import StoryChapters from "./components/StoryChapters";
import ArchiveContactSheet from "./components/ArchiveContactSheet";
import ChapterSpine from "./components/ChapterSpine";
import ChapterDossierDrawer from "./components/ChapterDossierDrawer";
import CommandPalette from "./components/CommandPalette";
import CustomCursor from "./components/CustomCursor";
import ExhibitionFooter from "./components/ExhibitionFooter";
import ToastBanner from "./components/ToastBanner";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [works, setWorks] = useState(EXHIBITION_WORKS_FALLBACK);
  const [dataSource, setDataSource] = useState("fallback");
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [dossierWork, setDossierWork] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const lenisRef = useRef(null);
  const scrollVelocityRef = useRef(0);
  const toastTimerRef = useRef(null);

  const activeWork = works[activeChapterIndex] || works[heroIndex] || works[0];

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(""), 2400);
  }, []);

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

  // Sync global CSS --accent variable & data-reduced-motion to active world
  useEffect(() => {
    if (activeWork?.accent) {
      document.documentElement.style.setProperty("--accent", activeWork.accent);
    }
  }, [activeWork]);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
  }, [reducedMotion]);

  // Lenis smooth inertia synced to GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      scrollVelocityRef.current = 0;
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e) => {
      scrollVelocityRef.current = e.velocity || 0;
      ScrollTrigger.update();
    });

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSection = useCallback(
    (elementId, optionalIndex) => {
      if (typeof optionalIndex === "number") {
        setHeroIndex(optionalIndex);
        setActiveChapterIndex(optionalIndex);
      }
      const target = document.getElementById(elementId);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: "auto" });
      }
    },
    [reducedMotion]
  );

  const handleSelectHeroWork = useCallback((idx) => {
    setHeroIndex(idx);
    setActiveChapterIndex(idx);
  }, []);

  const handleSyncPortal = useCallback(
    (idx) => {
      setHeroIndex(idx);
      setActiveChapterIndex(idx);
      showToast(`Portal synced to ${works[idx]?.shortLabel || "Chapter"}`);
    },
    [showToast, works]
  );

  const handleCopyChapterLink = useCallback(
    async (work) => {
      const url = `${window.location.origin}${window.location.pathname}#chapter-${work.chapter}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast(`Copied link for Act ${work.chapter}`);
      } catch {
        window.location.hash = `chapter-${work.chapter}`;
        showToast(`Selected Act ${work.chapter}`);
      }
    },
    [showToast]
  );

  return (
    <div className="relative min-h-[100svh] bg-[#08090c] text-[#f7f5f0]">
      {/* Single Shared Fixed WebGL Atmosphere Across Entire Exhibition */}
      <WebGLAtmosphere
        accentHex={activeWork.accent}
        variant={activeWork.shaderVariant}
        scrollVelocityRef={scrollVelocityRef}
        reducedMotion={reducedMotion}
      />

      <CustomCursor accentHex={activeWork.accent} reducedMotion={reducedMotion} />

      <ChapterSpine
        works={works}
        activeChapterIndex={activeChapterIndex}
        onJumpToChapter={scrollToSection}
      />

      <main>
        <HeroStage
          works={works}
          activeIndex={heroIndex}
          onSelectWork={handleSelectHeroWork}
          onEnterChapter={(work) => scrollToSection(`chapter-${work.chapter}`)}
          onInspectDossier={setDossierWork}
          onOpenPalette={() => setPaletteOpen(true)}
          reducedMotion={reducedMotion}
          onToggleMotion={() => {
            setReducedMotion((prev) => {
              const next = !prev;
              showToast(next ? "Reduced Motion Enabled" : "Shaders & Motion Active");
              return next;
            });
          }}
          dataSource={dataSource}
        />

        <VelocityMarquee
          works={works}
          activeAccent={activeWork.accent}
          scrollVelocityRef={scrollVelocityRef}
          reducedMotion={reducedMotion}
        />

        <StoryChapters
          works={works}
          activeChapterIndex={activeChapterIndex}
          onActiveChapterChange={setActiveChapterIndex}
          onInspectDossier={setDossierWork}
          onSyncPortal={handleSyncPortal}
          reducedMotion={reducedMotion}
        />

        <ArchiveContactSheet
          works={works}
          activeAccent={activeWork.accent}
          onInspectDossier={setDossierWork}
          reducedMotion={reducedMotion}
        />
      </main>

      <ExhibitionFooter
        activeAccent={activeWork.accent}
        dataSource={dataSource}
        onBackToTop={() => scrollToSection("portal-hero")}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <ChapterDossierDrawer
        work={dossierWork}
        onClose={() => setDossierWork(null)}
        onJumpToChapter={scrollToSection}
        onCopyLink={handleCopyChapterLink}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        works={works}
        onJumpToSection={scrollToSection}
        onInspectDossier={setDossierWork}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
        reducedMotion={reducedMotion}
      />

      <ToastBanner message={toastMessage} accentHex={activeWork.accent} />
    </div>
  );
}
