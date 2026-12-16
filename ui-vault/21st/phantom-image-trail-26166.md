# Phantom Image Trail (id: 26166)

- **Source URL**: https://21st.dev/@hyperiux/components/phantom-image-trail
- **Author / Registry**: Hyperiux Vault
- **Dependencies**: `gsap`
- **Pull Date**: 2026-12-16

## Adaptation Notes for KENSEI
- Converted from TypeScript/Next `"use client"` to React JSX matching KENSEI's Vite + Tailwind v4 stack.
- Updated pointer coordinates to compute **container-relative** `(clientX - rect.left, clientY - rect.top)` so the trail spawns accurately inside a scrolled vertical section rather than assuming a `top: 0` viewport canvas.
- Replaced hardcoded `DEFAULT_IMAGES` with real AniList key-art/cover images passed from `exhibitionWorks.js`.
- Mapped colors/typography to KENSEI tokens (`--bg`, `--surface`, `--text`, `--accent`, `--border`).
- Enforced `reducedMotion` prop + `(pointer: coarse)` / mobile static archival contact-sheet fallback so touch & reduced-motion users see all curated stills immediately with zero motion sickness.

## Original Reference Props & Mechanics
- Uses GSAP timeline pop-in (`scale: startScale -> endScale`, random `rotateZ`) and fade-out (`opacity: 0`, `exitScale`).
- Uses `IntersectionObserver` + `document.hidden` visibility gate (`createSuspendedRaf`) to pause RAF loops when offscreen or backgrounded.
- Supports `triggerDistance`, `idleSpawn`, `enableRotation`, `smoothMouse`, `lerpFactor`, and tap-to-spawn on touch if enabled.
