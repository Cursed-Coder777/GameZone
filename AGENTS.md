# AGENTS.md — OnScrollShapeMorph

## Project Overview

A Next.js 16 port of Codrops' On-Scroll Shape Morph demo. Converts a vanilla JS/HTML/CSS scroll animation demo into a modern Next.js app with TypeScript, Tailwind CSS, and App Router.

## Tech Stack

- **Framework:** Next.js 16.2.9 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + custom CSS for animation-specific styles
- **Animations:** GSAP 3.15 (with ScrollTrigger), Lenis 1.3.25 (smooth scrolling)
- **Utilities:** Splitting.js (text splitting), imagesLoaded (image preloading)
- **Package Manager:** pnpm
- **Lint:** ESLint with eslint-config-next

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind imports + all custom CSS from original
│   ├── layout.tsx           # Root layout (server component)
│   └── page.tsx             # Main page (server component)
├── components/
│   ├── CardSection.tsx      # "More you might like" cards
│   ├── ContentSection.tsx   # Reusable content block (6 instances)
│   ├── Frame.tsx            # Top navigation frame
│   ├── Intro.tsx            # Hero intro section
│   └── ScrollAnimator.tsx   # Client orchestrator: preload, Lenis, GSAP
├── lib/
│   ├── animations.ts        # 7 GSAP animation profiles (fx1–fx6, fxIntro)
│   ├── interactive-tilt.ts  # Mouse-driven 3D tilt effect
│   └── utils.ts             # preloadImages, lerp, map, calcWinsize, getCursorPos
└── types/
    └── splitting.d.ts       # Type declarations for Splitting.js
```

## Build & Dev

```bash
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm lint       # ESLint
```

## Architecture Notes

### Animation Orchestration
- `ScrollAnimator` is the sole `"use client"` boundary at the page level
- Exports are handled from `animations.ts` — all 7 profiles are self-contained GSAP `Timeline` factories
- Original `lenis.min.js` → npm `lenis@1` (identical API: `lerp`, `smoothWheel`, `raf` loop)
- GSAP + ScrollTrigger imported from npm `gsap` package

### Key Animations
- **fxIntro:** Hero image slides left, shrinks, brightness surge
- **fx1–fx6:** Two-step clip-path morph with image crossfade + staggered character reveals
- **InteractiveTilt:** `requestAnimationFrame` loop maps cursor → `translate/rotate` on `.content__img-wrap`

### Image Handling
- Background images used via CSS `background-image` (preserving original `background-size: cover` approach)
- Images loaded from `public/img/` directory

## Visual Parity

All CSS custom properties, grid layouts, font stacks (AlphaLyrae local + Tenon Typekit), responsive breakpoints, and animation timing/easing values are preserved 1:1 from the original Codrops demo.
