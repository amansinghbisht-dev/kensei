/**
 * Mainstream Anime Fandom Exhibition Lineup & batched AniList GraphQL fetcher
 * with localStorage caching and verified offline fallback.
 */

const BASE_URL = import.meta.env.BASE_URL || "/";

export const EXHIBITION_WORKS_FALLBACK = [
  {
    id: 101922,
    slug: "demon-slayer",
    chapter: "01",
    shortLabel: "Demon Slayer",
    titleEnglish: "Demon Slayer: Kimetsu no Yaiba",
    titleNative: "鬼滅の刃",
    year: 2019,
    season: "SPRING",
    format: "TV",
    episodes: 26,
    averageScore: 84,
    genres: ["Action", "Adventure", "Drama", "Fantasy", "Supernatural"],
    studio: "ufotable",
    director: "Haruo Sotozaki",
    arcTagline: "Hinokami Kagura // Infinity Castle",
    quote:
      "Set your heart ablaze — ufotable’s digital compositing and hand-painted flame choreography.",
    craftNote:
      "ufotable’s in-house digital photography team merges 3D camera projections with ukiyo-e sumi-ink linework, wrapping hand-drawn sword arcs in dynamic ember particle passes.",
    keySequence: "Episode 19 · Hinokami Kagura Dance",
    technicalSpec: "24fps 2D Cel + 3DCG Environment Projection",
    characters: ["Tanjiro Kamado", "Nezuko Kamado", "Kyojuro Rengoku"],
    accent: "#f59e6c",
    glow: "rgba(245, 158, 108, 0.34)",
    typeClass: "type-serif-epic",
    shaderVariant: 0,
    bannerImage: `${BASE_URL}images/anime/demon-slayer-banner.jpg`,
    coverImage: `${BASE_URL}images/anime/demon-slayer-cover.jpg`,
    siteUrl: "https://anilist.co/anime/101922",
  },
  {
    id: 16498,
    slug: "attack-on-titan",
    chapter: "02",
    shortLabel: "Attack on Titan",
    titleEnglish: "Attack on Titan",
    titleNative: "進撃の巨人",
    year: 2013,
    season: "SPRING",
    format: "TV",
    episodes: 25,
    averageScore: 85,
    genres: ["Action", "Drama", "Fantasy", "Mystery"],
    studio: "WIT STUDIO",
    director: "Tetsuro Araki",
    arcTagline: "Paradis Walls // The Rumbling",
    quote:
      "Dedicate your hearts — monumental vertical camera rigs sweeping across besieged skylines.",
    craftNote:
      "Signature thick-outline 'makeup' key frames paired with high-velocity 3D Maneuver Gear camera sweeps that race through multi-plane painted European rooftops.",
    keySequence: "Trost District · Vertical Omni-Directional Pursuit",
    technicalSpec: "Multi-Plane 3DCG Backgrounds + Bold Rim Lighting",
    characters: ["Eren Yeager", "Mikasa Ackerman", "Levi Ackerman"],
    accent: "#f1a143",
    glow: "rgba(241, 161, 67, 0.34)",
    typeClass: "type-monumental",
    shaderVariant: 1,
    bannerImage: `${BASE_URL}images/anime/attack-on-titan-banner.jpg`,
    coverImage: `${BASE_URL}images/anime/attack-on-titan-cover.jpg`,
    siteUrl: "https://anilist.co/anime/16498",
  },
  {
    id: 113415,
    slug: "jujutsu-kaisen",
    chapter: "03",
    shortLabel: "Jujutsu Kaisen",
    titleEnglish: "JUJUTSU KAISEN",
    titleNative: "呪術廻戦",
    year: 2020,
    season: "FALL",
    format: "TV",
    episodes: 24,
    averageScore: 86,
    genres: ["Action", "Drama", "Supernatural"],
    studio: "MAPPA",
    director: "Sunghoo Park",
    arcTagline: "Domain Expansion // Shibuya Incident",
    quote:
      "Throughout Heaven and Earth — fluid hand-to-hand sakuga erupting inside cursed Shibuya neon.",
    craftNote:
      "Loose, kinetic on-ones martial arts choreography colliding with extreme wide-angle lens distortion, harsh neon chromatic contrast, and sudden silence cuts.",
    keySequence: "Domain Expansion · Unlimited Void",
    technicalSpec: "Full-Frame Sakuga Cuts + Chromatic Impact Frames",
    characters: ["Yuji Itadori", "Satoru Gojo", "Megumi Fushiguro"],
    accent: "#ef4747",
    glow: "rgba(239, 71, 71, 0.36)",
    typeClass: "type-avant",
    shaderVariant: 2,
    bannerImage: `${BASE_URL}images/anime/jujutsu-kaisen-banner.jpg`,
    coverImage: `${BASE_URL}images/anime/jujutsu-kaisen-cover.jpg`,
    siteUrl: "https://anilist.co/anime/113415",
  },
  {
    id: 151807,
    slug: "solo-leveling",
    chapter: "04",
    shortLabel: "Solo Leveling",
    titleEnglish: "Solo Leveling",
    titleNative: "俺だけレベルアップな件",
    year: 2024,
    season: "WINTER",
    format: "TV",
    episodes: 12,
    averageScore: 82,
    genres: ["Action", "Adventure", "Fantasy"],
    studio: "A-1 Pictures",
    director: "Shunsuke Nakashige",
    arcTagline: "Arise // Shadow Monarch Awakening",
    quote:
      "Arise — razor-sharp cyan mana trails and relentless single-cut dungeon boss choreography.",
    craftNote:
      "High-contrast obsidian shadow silhouettes punctuated by electric cyan glowing eyes, sharp smear frames, and Hiroyuki Sawano’s brass-heavy kinetic percussion.",
    keySequence: "Blood-Red Commander Igris · Dungeon Duel",
    technicalSpec: "High-Contrast Glow Compositing + Smear Sakuga",
    characters: ["Sung Jinwoo", "Cha Hae-In", "Igris"],
    accent: "#35bbf1",
    glow: "rgba(53, 187, 241, 0.36)",
    typeClass: "type-system",
    shaderVariant: 3,
    bannerImage: `${BASE_URL}images/anime/solo-leveling-banner.jpg`,
    coverImage: `${BASE_URL}images/anime/solo-leveling-cover.png`,
    siteUrl: "https://anilist.co/anime/151807",
  },
  {
    id: 21,
    slug: "one-piece",
    chapter: "05",
    shortLabel: "One Piece",
    titleEnglish: "ONE PIECE",
    titleNative: "ワンピース",
    year: 1999,
    season: "FALL",
    format: "TV",
    episodes: null,
    averageScore: 87,
    genres: ["Action", "Adventure", "Comedy", "Drama", "Fantasy"],
    studio: "Toei Animation",
    director: "Konosuke Uda",
    arcTagline: "Drums of Liberation // New World",
    quote:
      "Charting the Grand Line — wild line-boil expressiveness, radiant gold horizons, and myth-making.",
    craftNote:
      "Toei’s modern web-gen animators embrace thick brush strokes, rubbery squash-and-stretch distortion, and explosive solar-gold impact frames across oceanic horizons.",
    keySequence: "Wano & Egghead · Liberation Impact Frames",
    technicalSpec: "Brush-Line Kagenashi + Expressive Squash & Stretch",
    characters: ["Monkey D. Luffy", "Roronoa Zoro", "Nami"],
    accent: "#f5a623",
    glow: "rgba(245, 166, 35, 0.36)",
    typeClass: "type-serif-epic",
    shaderVariant: 4,
    bannerImage: `${BASE_URL}images/anime/one-piece-banner.jpg`,
    coverImage: `${BASE_URL}images/anime/one-piece-cover.jpg`,
    siteUrl: "https://anilist.co/anime/21",
  },
  {
    id: 127230,
    slug: "chainsaw-man",
    chapter: "06",
    shortLabel: "Chainsaw Man",
    titleEnglish: "Chainsaw Man",
    titleNative: "チェンソーマン",
    year: 2022,
    season: "FALL",
    format: "TV",
    episodes: 12,
    averageScore: 84,
    genres: ["Action", "Drama", "Horror", "Supernatural"],
    studio: "MAPPA",
    director: "Ryu Nakayama",
    arcTagline: "Tokyo Special Division 4 // Ripcord",
    quote:
      "Rev the ripcord — 35mm live-action cinema framing colliding with visceral devil carnage.",
    craftNote:
      "Restrained 35mm filmic staging, natural ambient lighting, and grounded character acting that suddenly fractures into raw, high-speed chainsaw devastation.",
    keySequence: "Eternity Devil · Unbroken Ripcord Frenzy",
    technicalSpec: "35mm Anamorphic Framing + Subtle Film Grain LUT",
    characters: ["Denji", "Power", "Makima"],
    accent: "#ff4838",
    glow: "rgba(255, 72, 56, 0.38)",
    typeClass: "type-avant",
    shaderVariant: 5,
    bannerImage: `${BASE_URL}images/anime/chainsaw-man-banner.jpg`,
    coverImage: `${BASE_URL}images/anime/chainsaw-man-cover.png`,
    siteUrl: "https://anilist.co/anime/127230",
  },
];

const ANILIST_ENDPOINT = "https://graphql.anilist.co";
const CACHE_KEY = "kensei_exhibition_mainstream_v3";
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
  season
  seasonYear
  format
  episodes
  averageScore
  genres
  siteUrl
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
  characters(sort: FAVOURITES_DESC, perPage: 3) {
    nodes {
      name {
        full
      }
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
    const chars =
      Array.isArray(remote.characters?.nodes) && remote.characters.nodes.length > 0
        ? remote.characters.nodes.map((n) => n?.name?.full).filter(Boolean)
        : base.characters;
    return {
      ...base,
      titleEnglish: remote.title?.english || remote.title?.romaji || base.titleEnglish,
      titleNative: normalizeNativeTitle(remote.title?.native, base.titleNative),
      year: remote.seasonYear || base.year,
      season: remote.season || base.season,
      format: remote.format || base.format,
      episodes: remote.episodes ?? base.episodes,
      averageScore: remote.averageScore ?? base.averageScore,
      genres:
        Array.isArray(remote.genres) && remote.genres.length > 0 ? remote.genres : base.genres,
      studio: remote.studios?.nodes?.[0]?.name || base.studio,
      characters: chars,
      siteUrl: remote.siteUrl || base.siteUrl,
      accent,
      glow: hexToGlow(accent, base.glow),
      bannerImage: base.bannerImage,
      coverImage: base.coverImage,
      remoteBannerImage: remote.bannerImage || remote.coverImage?.extraLarge || null,
      remoteCoverImage: remote.coverImage?.extraLarge || remote.coverImage?.large || null,
    };
  });
}

export async function fetchExhibitionWorks(signal) {
  try {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (
        cached?.timestamp &&
        Date.now() - cached.timestamp < CACHE_TTL_MS &&
        Array.isArray(cached.works)
      ) {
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
