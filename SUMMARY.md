# OnScrollShapeMorph — Next.js Port

## Goal
- Convert the Codrops OnScrollShapeMorph vanilla JS project into a Next.js 16 app (TypeScript, Tailwind v4, App Router, React Compiler, ESLint, `src/`, import alias `@/*`) — achieving pixel-perfect UI parity, preferring Tailwind CSS over plain CSS wherever possible, falling back to plain CSS only for what Tailwind cannot express.

## Constraints & Preferences
- pnpm exclusively, Tailwind CSS v4, Next.js 16 with React Compiler enabled
- App Router with `src/` directory, import alias `@/*`
- GSAP 3.15, Lenis 1.3.25, Splitting 1.1, imagesloaded as animation dependencies
- All 7 animation profiles (fxIntro, fx1–fx6), InteractiveTilt, smooth scrolling must be preserved exactly
- Browser-DOM-dependent code must be behind `next/dynamic` with `ssr: false`
- Branch named `main`
- Maximize Tailwind utility classes in components; keep only necessary CSS in `globals.css`

## Progress
### Done
- Next.js project scaffolded with TypeScript, ESLint, Tailwind, `src/` dir, App Router, import alias
- Installed `gsap`, `lenis@1`, `splitting`, `imagesloaded`, `@types/imagesloaded`, `babel-plugin-react-compiler`
- Copied all static assets: 17 images to `public/img/`, 2 font files to `public/fonts/`, favicon to `public/favicon.ico`
- Created `src/lib/utils.ts` — `preloadImages`, `lerp`, `getCursorPos`, `map`, `calcWinsize`
- Created `src/lib/interactive-tilt.ts` — `InteractiveTilt` class with lazy browser API init via `ensureInit()`
- Created `src/lib/animations.ts` — `createAnimations(gsap, ScrollTrigger)` factory returning 7 animation profiles; fixed `prepareTextForAnimation` to accept `gsap` param for initial `opacity: 0` set (prevents FOUC)
- Created `src/components/Frame.tsx`, `Intro.tsx`, `ContentSection.tsx`, `CardSection.tsx`, `ScrollAnimator.tsx`, `PageShell.tsx`
- Created `src/types/splitting.d.ts` — type declaration for Splitting.js
- Configured `next.config.ts` with `reactCompiler: true`
- Created `AGENTS.md` with full project documentation
- Configured `layout.tsx` with Typekit link and proper metadata
- Initial `git` commit; branch renamed `master` → `main`
- Build passes with zero TypeScript/lint errors
- **Tailwind Migration**: All components rewritten with Tailwind utility classes. `globals.css` reduced to only Tailwind-unsupported rules: `@font-face`, `:root` custom properties, grid-area references, keyframes, `::first-letter`, pseudo-elements, `clamp`/`calc`, font-feature-settings, media queries for layout.

### In Progress
- None

### Blocked
- None

## Key Decisions
- Used `next/dynamic` with `ssr: false` via `PageShell` wrapper to prevent GSAP/Splitting/imagesLoaded/Lenis from evaluating on the server
- Converted animation profiles to `createAnimations(gsap, ScrollTrigger)` factory to support dynamic GSAP imports
- Used CSS `background-image` for images (not Next.js `<Image>`) to preserve original `background-size: cover` rendering
- Used `lenis@1` specifically to match original API (`lerp`, `smoothWheel`, `raf` loop)
- Tailwind classes applied to elements wherever CSS properties are simple enough (padding, display, sizing, opacity, spacing, borders, text alignment); grid-area, pseudo-elements, keyframes, calc/clamp/font-feature-settings kept in CSS
- Branch renamed `master` → `main` per user request

## Relevant Files
- `/src/app/globals.css` — all styles (Tailwind import + remaining custom CSS)
- `/src/components/ScrollAnimator.tsx` — client orchestrator: dynamic GSAP import, Lenis init, animation setup, loading state
- `/src/lib/animations.ts` — all 7 GSAP animation profiles via `createAnimations` factory
- `/src/lib/interactive-tilt.ts` — 3D cursor-driven tilt effect
- `/src/lib/utils.ts` — utility functions (preloadImages, lerp, map, etc.)
- `/src/components/PageShell.tsx` — client wrapper isolating `next/dynamic` with `ssr: false`
- `/src/app/page.tsx` — main page data (text, images, layout)
- `/src/components/ContentSection.tsx` — reusable content block
- `/public/img/` — 17 background images
- `/public/fonts/` — AlphaLyrae-Medium woff/woff2
- `AGENTS.md` — project documentation
