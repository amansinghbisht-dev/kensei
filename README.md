<div align="center">

# KENSEI // Modern Anime Cinema Exhibition

**An interactive Intensity Level 3 digital exhibition celebrating landmark modern anime cinematography—featuring a full-bleed 6-world portal, Lenis + GSAP ScrollTrigger story chapters, a single adaptive Three.js GLSL shader canvas, and a cursor-reactive key-visual archive.**

[![CI Build Check](https://github.com/amansinghbisht-dev/kensei/actions/workflows/ci.yml/badge.svg)](https://github.com/amansinghbisht-dev/kensei/actions/workflows/ci.yml)
[![React 19](https://img.shields.io/badge/React-19-111318?style=flat&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite 6](https://img.shields.io/badge/Vite-6-111318?style=flat&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-GLSL-111318?style=flat&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP + Lenis](https://img.shields.io/badge/Motion-GSAP%20%2B%20Lenis-111318?style=flat&logo=greensock&logoColor=88CE02)](https://gsap.com/)

[🚀 Live Demo](https://amansinghbisht-dev.github.io/kensei/) · [📖 Architecture Highlights](#architecture-highlights) · [🧪 Multi-Viewport QA](#verification--qa)

![KENSEI Full-Bleed Portal](./docs/screenshots/hero-jjk-1440.png)

</div>

---

## Exhibition Showcase

| Desktop Exhibition (`1440×900`) | Slide-Over Chapter Dossier |
| :---: | :---: |
| ![Desktop Full Exhibition](./docs/screenshots/desktop-1440.png) | ![Chapter Dossier Drawer](./docs/screenshots/dossier-drawer-1440.png) |

| Tablet (`768×1024`) | Mobile (`390×844`) |
| :---: | :---: |
| ![Tablet View](./docs/screenshots/tablet-768.png) | ![Mobile View](./docs/screenshots/mobile-390.png) |

---

## Architecture Highlights

- **Single Shared Adaptive WebGL Canvas (`<= 1` Context Budget)**: [WebGLAtmosphere.jsx](./src/components/WebGLAtmosphere.jsx) renders one fixed full-viewport Three.js fragment shader (`dpr <= 1.5`, `powerPreference: "low-power"`, `IntersectionObserver` pausing, and full `.dispose()` cleanup) that morphs seamlessly across 6 world-specific shader modes as you switch tabs or scroll through acts.
- **Full-Bleed Portal & Vertical Story Chapters**: [HeroStage.jsx](./src/components/HeroStage.jsx) pairs dynamic per-world typography voices (`Cormorant Garamond`, `Bebas Neue`, `Syne`, `Space Grotesk`) and Japanese `Shippori Mincho` titles with [StoryChapters.jsx](./src/components/StoryChapters.jsx) and [VelocityMarquee.jsx](./src/components/VelocityMarquee.jsx) driven by **Lenis** smooth scroll synced to **GSAP ScrollTrigger**.
- **21st.dev Phantom Image Trail & Local Vault**: [ArchiveContactSheet.jsx](./src/components/ArchiveContactSheet.jsx) adapts 21st.dev's *Phantom Image Trail* (`id: 26166`, archived in [ui-vault/21st](./ui-vault/21st/README.md)) with container-relative pointer tracking, studio filtering, and an accessible static contact-sheet grid on touch devices and reduced-motion states.
- **Keyboard-First Navigation & Dossier Drawer**: Instant `Ctrl+K` / `Cmd+K` [CommandPalette.jsx](./src/components/CommandPalette.jsx), a fixed desktop `01–06` [ChapterSpine.jsx](./src/components/ChapterSpine.jsx), and an accessible slide-over [ChapterDossierDrawer.jsx](./src/components/ChapterDossierDrawer.jsx) with `Esc` dismissal.
- **AniList Metadata + Local High-Res Plates**: [exhibitionWorks.js](./src/data/exhibitionWorks.js) enriches titles via batched AniList GraphQL queries cached in `localStorage`, backed by verified local key-visual assets under `public/images/anime/` for zero-latency rendering.
- **SPA Hosting & CI**: Preconfigured with [vercel.json](./vercel.json), [public/_redirects](./public/_redirects), and [.github/workflows/ci.yml](./.github/workflows/ci.yml).

---

## Featured Lineup

| Act | Title | Studio | Shader Mode |
| --- | --- | --- | --- |
| `01` | Demon Slayer: Kimetsu no Yaiba (`鬼滅の刃`) | ufotable | Hinokami Kagura flame ribbons & embers |
| `02` | Attack on Titan (`進撃の巨人`) | WIT STUDIO | Rumbling diagonal steam storm & ash |
| `03` | JUJUTSU KAISEN (`呪術廻戦`) | MAPPA | Domain Expansion cursed pulse rings |
| `04` | Solo Leveling (`俺だけレベルアップな件`) | A-1 Pictures | Shadow Monarch vertical cyan mana streaks |
| `05` | ONE PIECE (`ワンピース`) | Toei Animation | Radiant Gear 5 sunbeams & sea mist |
| `06` | Chainsaw Man (`チェンソーマン`) | MAPPA | Kinetic ripcord diagonal slashes & sparks |

---

## Quick Start

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```

---

## Verification & QA

Run the automated Playwright production audit across Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`), and `prefers-reduced-motion: reduce`:

```bash
npm run build
npm run verify
```

`scripts/auto-verify.mjs` serves `dist/` locally on `127.0.0.1` and asserts zero console/page/HTTP errors, zero broken images, zero horizontal overflow, WCAG contrast, `44px+` mobile touch targets, `<= 1` active WebGL canvas (`dpr <= 1.5`, `low-power`), `Ctrl+K` / `Esc` palette behavior, and Dossier drawer state transitions.
