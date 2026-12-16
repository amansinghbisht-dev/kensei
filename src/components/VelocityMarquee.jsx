import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function VelocityMarquee({
  works,
  activeAccent,
  scrollVelocityRef,
  reducedMotion,
}) {
  const rowTopRef = useRef(null);
  const rowBottomRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !rowTopRef.current || !rowBottomRef.current) return undefined;

    let posTop = 0;
    let posBottom = -50;
    let direction = 1;

    const tick = (_time, deltaTime) => {
      const dt = Math.min((deltaTime || 16.6) / 1000, 0.05);
      const rawVel = scrollVelocityRef?.current ?? 0;
      if (Math.abs(rawVel) > 0.3) {
        direction = rawVel >= 0 ? 1 : -1;
      }

      const speedBoost = 1 + Math.min(Math.abs(rawVel) * 0.14, 3.8);
      const step = dt * 3.8 * speedBoost * direction;

      posTop -= step;
      if (posTop <= -50) posTop += 50;
      if (posTop > 0) posTop -= 50;

      posBottom += step * 0.85;
      if (posBottom >= 0) posBottom -= 50;
      if (posBottom < -50) posBottom += 50;

      if (rowTopRef.current) {
        rowTopRef.current.style.transform = `translate3d(${posTop}%, 0, 0)`;
      }
      if (rowBottomRef.current) {
        rowBottomRef.current.style.transform = `translate3d(${posBottom}%, 0, 0)`;
      }
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [reducedMotion, scrollVelocityRef]);

  const topItems = works.map((w) => `${w.chapter} · ${w.titleNative} · ${w.studio.toUpperCase()}`);
  const bottomItems = works.map((w) => `${w.shortLabel.toUpperCase()} // ${w.year}`);

  return (
    <section
      aria-label="Exhibition kinetic ticker"
      className="relative z-20 overflow-hidden border-y border-white/15 bg-[#0c0e13] py-6 select-none"
    >
      <div className="space-y-3">
        <div className="overflow-hidden whitespace-nowrap">
          <div ref={rowTopRef} className="inline-flex w-max will-change-transform">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {topItems.map((label, idx) => (
                  <span
                    key={`${dup}-top-${idx}`}
                    className="font-mono-tech inline-flex items-center gap-4 text-xs uppercase tracking-[0.24em] text-[#d6d1c8]"
                  >
                    <span
                      className="inline-block h-1.5 w-1.5"
                      style={{ backgroundColor: works[idx]?.accent || activeAccent }}
                    />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden whitespace-nowrap">
          <div ref={rowBottomRef} className="inline-flex w-max will-change-transform">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                {bottomItems.map((label, idx) => (
                  <span
                    key={`${dup}-bot-${idx}`}
                    className="type-monumental inline-flex items-center gap-5 text-3xl tracking-[0.06em] text-[#f7f5f0]/85 sm:text-4xl"
                  >
                    <span>{label}</span>
                    <span style={{ color: works[idx]?.accent || activeAccent }}>/</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
