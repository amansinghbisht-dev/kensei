/**
 * Exhibition 6-title lineup & single batched AniList GraphQL fetcher
 * with localStorage caching and verified offline fallback.
 */

export const EXHIBITION_WORKS_FALLBACK = [
  {
    id: 47,
    slug: "akira",
    chapter: "01",
    titleEnglish: "AKIRA",
    titleNative: "アキラ",
    year: 1988,
    format: "MOVIE",
    episodes: 1,
    studio: "Tokyo Movie Shinsha",
    director: "Katsuhiro Otomo",
    medium: "35mm Cel / Theatrical",
    genres: ["Action", "Psychological", "Sci-Fi"],
    accent: "#e45d50",
    curatorialNote:
      "Hand-painted Neo-Tokyo megastructures lit by 327 distinct cel colors and kinetic light trails.",
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/47-fof8HqtNDtvx.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx47-4CR68arv452h.jpg",
  },
  {
    id: 30,
    slug: "evangelion",
    chapter: "02",
    titleEnglish: "Neon Genesis Evangelion",
    titleNative: "新世紀エヴァンゲリオン",
    year: 1995,
    format: "TV",
    episodes: 26,
    studio: "GAINAX",
    director: "Hideaki Anno",
    medium: "16mm Broadcast / Archival",
    genres: ["Drama", "Mecha", "Psychological"],
    accent: "#f17843",
    curatorialNote:
      "Stark Matisse-inspired typography, brutalist NERV telemetry, and psychological stillness.",
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/30-gEMoHHIqxDgN.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx30-AI1zr74Dh4ye.jpg",
  },
  {
    id: 1,
    slug: "cowboy-bebop",
    chapter: "03",
    titleEnglish: "Cowboy Bebop",
    titleNative: "カウボーイビバップ",
    year: 1998,
    format: "TV",
    episodes: 26,
    studio: "Sunrise",
    director: "Shinichiro Watanabe",
    medium: "Analog Film Noir / Jazz",
    genres: ["Action", "Drama", "Sci-Fi"],
    accent: "#f16b50",
    curatorialNote:
      "Weightless frontier silhouettes drifting between analog film grain and Yoko Kanno's brass.",
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1-OquNCNB6srGe.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1-GCsPm7waJ4kS.png",
  },
  {
    id: 43,
    slug: "ghost-in-the-shell",
    chapter: "04",
    titleEnglish: "Ghost in the Shell",
    titleNative: "攻殻機動隊",
    year: 1995,
    format: "MOVIE",
    episodes: 1,
    studio: "Production I.G",
    director: "Mamoru Oshii",
    medium: "35mm Cel & Digital Compositing",
    genres: ["Action", "Psychological", "Sci-Fi"],
    accent: "#4aa3a1",
    curatorialNote:
      "Rain-soaked Hong Kong alleyways dissolving into emerald phosphor and quiet existential drift.",
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/43-uDbk1jrG9yod.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx43-Y6EjeEMM14dj.png",
  },
  {
    id: 120377,
    slug: "edgerunners",
    chapter: "05",
    titleEnglish: "Cyberpunk: Edgerunners",
    titleNative: "サイバーパンク エッジランナーズ",
    year: 2022,
    format: "ONA",
    episodes: 10,
    studio: "TRIGGER",
    director: "Hiroyuki Imaishi",
    medium: "Digital Cel / High-Chroma",
    genres: ["Action", "Drama", "Sci-Fi"],
    accent: "#78f150",
    curatorialNote:
      "High-voltage velocity and calligraphic squash-and-stretch colliding with Night City skyline gloom.",
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/120377-c15oLS8CA31s.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx120377-ayZPoxiWt4Li.jpg",
  },
  {
    id: 154587,
    slug: "frieren",
    chapter: "06",
    titleEnglish: "Frieren: Beyond Journey’s End",
    titleNative: "葬送のフリーレン",
    year: 2023,
    format: "TV",
    episodes: 28,
    studio: "MADHOUSE",
    director: "Keiichiro Saito",
    medium: "Digital Watercolor / Pastoral",
    genres: ["Adventure", "Drama", "Fantasy"],
    accent: "#bbf1a1",
    curatorialNote:
      "Measured tempo and wide-horizon pastoral stillness capturing centuries compressed into memory.",
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/154587-ivXNJ23SM1xB.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587-qQTzQnEJJ3oB.jpg",
  },
];

const ANILIST_ENDPOINT = "https://graphql.anilist.co";
const CACHE_KEY = "kurokawa_exhibition_anilist_v2";
const CACHE_TTL_MS = 1000 * 60 * 60 * 6;

const BATCH_QUERY = `
query ExhibitionLineup {
  akira: Media(id: 47, type: ANIME) { ...ExhibitionFields }
  evangelion: Media(id: 30, type: ANIME) { ...ExhibitionFields }
  bebop: Media(id: 1, type: ANIME) { ...ExhibitionFields }
  gits: Media(id: 43, type: ANIME) { ...ExhibitionFields }
  edgerunners: Media(id: 120377, type: ANIME) { ...ExhibitionFields }
  frieren: Media(id: 154587, type: ANIME) { ...ExhibitionFields }
}

fragment ExhibitionFields on Media {
  id
  seasonYear
  format
  episodes
  title {
    romaji
    english
    native
  }
  bannerImage
  coverImage {
    extraLarge
    large
    color
  }
  genres
  studios(isMain: true) {
    nodes {
      name
    }
  }
}
`;

function sanitizeAccentHex(hex, fallbackHex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return fallbackHex;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return fallbackHex;
  const d = max - min;
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  const hueDeg = h * 60;
  if (hueDeg >= 250 && hueDeg <= 315) return fallbackHex;
  return hex;
}

export function buildArchivalPlateSvg(work) {
  const accent = work?.accent || "#d94126";
  const nativeTitle = work?.titleNative || "間";
  const engTitle = work?.titleEnglish || "EXHIBITION";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
    <defs>
      <radialGradient id="g1" cx="72%" cy="35%" r="65%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
        <stop offset="55%" stop-color="#14171d" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#0a0b0d" stop-opacity="1"/>
      </radialGradient>
      <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(242,239,233,0.05)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1600" height="900" fill="#0a0b0d"/>
    <rect width="1600" height="900" fill="url(#g1)"/>
    <rect width="1600" height="900" fill="url(#grid)"/>
    <circle cx="1140" cy="340" r="240" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.5"/>
    <circle cx="1140" cy="340" r="340" fill="none" stroke="rgba(242,239,233,0.12)" stroke-width="1"/>
    <text x="1140" y="370" text-anchor="middle" font-family="serif" font-size="112" fill="rgba(242,239,233,0.14)">${nativeTitle}</text>
    <text x="120" y="790" font-family="monospace" font-size="18" letter-spacing="6" fill="rgba(242,239,233,0.35)">ARCHIVAL PLATE // ${engTitle.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function normalizeNativeTitle(remoteNative, fallbackNative) {
  if (!remoteNative) return fallbackNative;
  if (/^[A-Za-z0-9\s:/-]+$/.test(remoteNative)) return fallbackNative;
  if (remoteNative.includes("/")) {
    const jpPart = remoteNative.split("/").pop()?.trim();
    return jpPart || fallbackNative;
  }
  return remoteNative;
}

function mergeAniListPayload(data) {
  const aliases = ["akira", "evangelion", "bebop", "gits", "edgerunners", "frieren"];
  return EXHIBITION_WORKS_FALLBACK.map((base, idx) => {
    const remote = data?.[aliases[idx]];
    if (!remote) return base;
    return {
      ...base,
      titleEnglish: remote.title?.english || remote.title?.romaji || base.titleEnglish,
      titleNative: normalizeNativeTitle(remote.title?.native, base.titleNative),
      year: remote.seasonYear || base.year,
      format: remote.format || base.format,
      episodes: remote.episodes || base.episodes,
      genres: remote.genres?.length ? remote.genres : base.genres,
      studio: remote.studios?.nodes?.[0]?.name || base.studio,
      accent: sanitizeAccentHex(remote.coverImage?.color, base.accent),
      bannerImage: remote.bannerImage || remote.coverImage?.extraLarge || base.bannerImage,
      coverImage: remote.coverImage?.extraLarge || remote.coverImage?.large || base.coverImage,
    };
  });
}

export async function fetchExhibitionWorks(signal) {
  try {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached?.timestamp && Date.now() - cached.timestamp < CACHE_TTL_MS && Array.isArray(cached.works)) {
        return { works: cached.works, source: "cache" };
      }
    }
  } catch {
    // Ignore storage access failures
  }

  try {
    const res = await fetch(ANILIST_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query: BATCH_QUERY }),
      signal,
    });

    if (!res.ok) throw new Error(`AniList HTTP ${res.status}`);
    const json = await res.json();
    if (!json?.data) throw new Error("AniList empty payload");

    const works = mergeAniListPayload(json.data);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), works }));
    } catch {
      // Ignore quota errors
    }
    return { works, source: "anilist" };
  } catch {
    return { works: EXHIBITION_WORKS_FALLBACK, source: "fallback" };
  }
}
