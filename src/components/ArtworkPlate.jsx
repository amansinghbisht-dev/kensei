import { useEffect, useState } from "react";
import { buildArchivalPlateSvg } from "../data/exhibitionWorks";

export default function ArtworkPlate({
  work,
  variant = "banner",
  className = "",
  eager = false,
}) {
  const primary =
    variant === "cover"
      ? work?.coverImage || work?.bannerImage
      : work?.bannerImage || work?.coverImage;

  const [src, setSrc] = useState(primary || buildArchivalPlateSvg(work));

  useEffect(() => {
    setSrc(primary || buildArchivalPlateSvg(work));
  }, [primary, work]);

  const handleError = () => {
    const alternate = variant === "cover" ? work?.bannerImage : work?.coverImage;
    if (alternate && src !== alternate && !src.startsWith("data:image/svg")) {
      setSrc(alternate);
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
      alt={`${work?.titleEnglish || "Anime key visual"} (${work?.titleNative || ""})`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
}
