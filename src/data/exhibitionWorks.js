/**
 * Mainstream Anime Fandom Exhibition Lineup & batched AniList GraphQL fetcher
 * with localStorage caching and verified offline fallback.
 */

export const EXHIBITION_WORKS_FALLBACK = [
  {
    id: 101922,
    slug: "demon-slayer",
    chapter: "01",
    shortLabel: "Demon Slayer",
    titleEnglish: "Demon Slayer: Kimetsu no Yaiba",
    titleNative: "鬼滅の刃",
    year: 2019,
    format: "TV",
    episodes: 26,
    studio: "ufotable",
    director: "Haruo Sotozaki",
    arcTagline: "Hinokami Kagura // Infinity Castle",
    quote: "Set your heart ablaze — ufotable’s digital compositing and hand-painted flame choreography.",
    accent: "#f59e6c",
    glow: "rgba(245, 158, 108, 0.34)",
    typeClass: "type-serif-epic",
    shaderVariant: 0,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/101922-33MtJGsUSxga.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101922-WBsBl0ClmgYL.jpg",
  },
  {
    id: 16498,
    slug: "attack-on-titan",
    chapter: "02",
    shortLabel: "Attack on Titan",
    titleEnglish: "Attack on Titan",
    titleNative: "進撃の巨人",
    year: 2013,
    format: "TV",
    episodes: 25,
    studio: "WIT STUDIO",
    director: "Tetsuro Araki",
    arcTagline: "Paradis Walls // The Rumbling",
    quote: "Dedicate your hearts — monumental vertical camera rigs sweeping across besieged skylines.",
    accent: "#f1a143",
    glow: "rgba(241, 161, 67, 0.34)",
    typeClass: "type-monumental",
    shaderVariant: 1,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/16498-8jpFCOcDmneX.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-buvcRTBx4NSm.jpg",
  },
  {
    id: 113415,
    slug: "jujutsu-kaisen",
    chapter: "03",
    shortLabel: "Jujutsu Kaisen",
    titleEnglish: "JUJUTSU KAISEN",
    titleNative: "呪術廻戦",
    year: 2020,
    format: "TV",
    episodes: 24,
    studio: "MAPPA",
    director: "Sunghoo Park",
    arcTagline: "Domain Expansion // Shibuya Incident",
    quote: "Throughout Heaven and Earth — fluid hand-to-hand sakuga erupting inside cursed Shibuya neon.",
    accent: "#ef4747",
    glow: "rgba(239, 71, 71, 0.36)",
    typeClass: "type-avant",
    shaderVariant: 2,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/113415-jQBSkxWAAk83.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg",
  },
  {
    id: 151807,
    slug: "solo-leveling",
    chapter: "04",
    shortLabel: "Solo Leveling",
    titleEnglish: "Solo Leveling",
    titleNative: "俺だけレベルアップな件",
    year: 2024,
    format: "TV",
    episodes: 12,
    studio: "A-1 Pictures",
    director: "Shunsuke Nakashige",
    arcTagline: "Arise // Shadow Monarch Awakening",
    quote: "Arise — razor-sharp cyan mana trails and relentless single-cut dungeon boss choreography.",
    accent: "#35bbf1",
    glow: "rgba(53, 187, 241, 0.36)",
    typeClass: "type-system",
    shaderVariant: 3,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-37yfQA3ym8PA.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png",
  },
  {
    id: 21,
    slug: "one-piece",
    chapter: "05",
    shortLabel: "One Piece",
    titleEnglish: "ONE PIECE",
    titleNative: "ワンピース",
    year: 1999,
    format: "TV",
    episodes: null,
    studio: "Toei Animation",
    director: "Konosuke Uda",
    arcTagline: "Drums of Liberation // New World",
    quote: "Charting the Grand Line — wild line-boil expressiveness, radiant gold horizons, and myth-making.",
    accent: "#f5a623",
    glow: "rgba(245, 166, 35, 0.36)",
    typeClass: "type-serif-epic",
    shaderVariant: 4,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21-wf37VakJmZqs.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21-ELSYx3yMPcKM.jpg",
  },
  {
    id: 127230,
    slug: "chainsaw-man",
    chapter: "06",
    shortLabel: "Chainsaw Man",
    titleEnglish: "Chainsaw Man",
    titleNative: "チェンソーマン",
    year: 2022,
    format: "TV",
    episodes: 12,
    studio: "MAPPA",
    director: "Ryu Nakayama",
    arcTagline: "Tokyo Special Division 4 // Ripcord",
    quote: "Rev the ripcord — 35mm live-action cinema framing colliding with visceral devil carnage.",
    accent: "#ff4838",
    glow: "rgba(255, 72, 56, 0.38)",
    typeClass: "type-avant",
    shaderVariant: 5,
    bannerImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/banner/127230-o8IRwCGVr9KW.jpg",
    coverImage:
      "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127230-DdP4vAdssLoz.png",
  },
];

const ANILIST_ENDPOINT = "https://graphql.anilist.co";
const CACHE_KEY = "kensei_exhibition_mainstream_v1";
const CACHE_TTL_MS = 1000 * 60 * 60 * 6;

const BATCH_QUERY = `
query MainstreamExhibition {
  demonslayer: Media(id: 101922, type: ANIME) { ...ExhibitionFields }
  aot: Media(id: 16498, type: ANIME) { ...ExhibitionFields }
  jjk: Media(id: 113415, type: ANIME) { ...ExhibitionFields }
  sololeveling: Media(id: 151807, type: ANIME) { ...ExhibitionFields }
  onepiece: Media(id: 21, type: ANIME) { ...ExhibitionFields }
  chainsawman: Media(id: 127230, type: ANIME) { ...ExhibitionFields }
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
  const l = (max + min) / 2;
  // Keep accents vivid and bright enough for dark stage highlights
  if (l < 0.42 || max === min) return fallbackHex;
  const d = max - min;
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  const hueDeg = h * 60;
  if (hueDeg >= 250 && hueDeg <= 315) return fallbackHex;
  return hex;
}

function hexToGlow(hex, fallbackGlow) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return fallbackGlow;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, 0.36)`;
}

export function buildArchivalPlateSvg(work) {
  const accent = work?.accent || "#f59e6c";
  const nativeTitle = work?.titleNative || "アニメ";
  const engTitle = work?.titleEnglish || "ANIME EXHIBITION";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
    <defs>
      <radialGradient id="g1" cx="70%" cy="38%" r="65%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="#171920" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#08090c" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="1600" height="900" fill="#08090c"/>
    <rect width="1600" height="900" fill="url(#g1)"/>
    <circle cx="1120" cy="360" r="240" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
    <text x="1120" y="395" text-anchor="middle" font-family="serif" font-size="112" fill="rgba(247,245,240,0.2)">${nativeTitle}</text>
    <text x="120" y="790" font-family="monospace" font-size="20" letter-spacing="6" fill="rgba(247,245,240,0.45)">${engTitle.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function normalizeNativeTitle(remoteNative, fallbackNative) {
  if (!remoteNative || /^[A-Za-z0-9\s:/-]+$/.test(remoteNative)) return fallbackNative;
  return remoteNative;
}

function mergeAniListPayload(data) {
  const aliases = ["demonslayer", "aot", "jjk", "sololeveling", "onepiece", "chainsawman"];
  return EXHIBITION_WORKS_FALLBACK.map((base, idx) => {
    const remote = data?.[aliases[idx]];
    if (!remote) return base;
    const accent = sanitizeAccentHex(remote.coverImage?.color, base.accent);
    return {
      ...base,
      titleEnglish: remote.title?.english || remote.title?.romaji || base.titleEnglish,
      titleNative: normalizeNativeTitle(remote.title?.native, base.titleNative),
      year: remote.seasonYear || base.year,
      format: remote.format || base.format,
      episodes: remote.episodes ?? base.episodes,
      studio: remote.studios?.nodes?.[0]?.name || base.studio,
      accent,
      glow: hexToGlow(accent, base.glow),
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
    // Ignore storage errors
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
