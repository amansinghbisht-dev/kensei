import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor({ accentHex, reducedMotion }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fineDesktop =
      !reducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.innerWidth >= 1024;

    if (!fineDesktop || !ringRef.current || !dotRef.current) return undefined;

    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.24, ease: "power3.out" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.24, ease: "power3.out" });
    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.08, ease: "power3.out" });

    const onMove = (e) => {
      setVisible(true);
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target?.closest?.("[data-cursor]");
      const mode = target?.getAttribute("data-cursor") || "";
      if (mode === "inspect") setLabel("INSPECT");
      else if (mode === "enter") setLabel("ENTER");
      else if (mode === "trail") setLabel("TRAIL");
      else if (mode === "magnetic") setLabel("•");
      else setLabel("");
    };

    const onLeave = () => setVisible(false);
    const onPointerDown = () => setLabel("");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const isExpanded = Boolean(label && label !== "•");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] hidden lg:block transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,background-color] duration-200"
        style={{
          width: isExpanded ? "68px" : label === "•" ? "38px" : "28px",
          height: isExpanded ? "68px" : label === "•" ? "38px" : "28px",
          borderColor: accentHex,
          backgroundColor: isExpanded ? `${accentHex}22` : "transparent",
        }}
      >
        {isExpanded && (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#f7f5f0]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ backgroundColor: accentHex }}
      />
    </div>
  );
}
