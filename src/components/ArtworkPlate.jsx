import { useEffect, useState } from "react";
import { buildArchivalPlateSvg } from "../data/exhibitionWorks";

export default function ArtworkPlate({ work, className = "", eager = false }) {
  const [src, setSrc] = useState(work?.bannerImage || buildArchivalPlateSvg(work));

  useEffect(() => {
    setSrc(work?.bannerImage || buildArchivalPlateSvg(work));
  }, [work]);

  const handleError = () => {
    const cover = work?.coverImage;
    if (cover && src !== cover && !src.startsWith("data:image/svg")) {
      setSrc(cover);
      return;
    }
    const fallbackSvg = buildArchivalPlateSvg(work);
    if (src !== fallbackSvg) {
      setSrc(fallbackSvg);
    }
  };

  return (
    <img
      src={src}
      alt={`${work?.titleEnglish || "Anime artwork"} — ${work?.titleNative || ""}`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
}
