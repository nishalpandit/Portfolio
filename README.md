# Nishal Kumar Pandit — 2026 Portfolio

A screenshot-directed, responsive editorial developer portfolio, built with React, Vite, Tailwind CSS and Framer Motion. No WebGL or custom scroll engine. The original uploaded portrait and resume are retained.

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The Vite base is `/Portfolio/`. The production site targets `https://nishalpandit.github.io/Portfolio/`.

## GitHub Pages

Copy these files into the Portfolio repository root, commit and push to `main`. In Settings → Pages → Build and deployment, choose GitHub Actions. `.github/workflows/deploy.yml` runs `npm ci`, builds `dist/` and deploys the Pages artifact. The workflow also supports manual dispatch. No token or private credentials are required for the public activity feed.

## Content and data

- `src/data/portfolio2026.js`: project descriptions, repository archive and supplied contribution snapshot (530 contributions as of 2026-12-12).
- `src/lib/github.js`: public GitHub events and repository requests, cached commits and fallback archive. Only 2026 repositories and commits are shown. The heatmap is a dated snapshot, not live GraphQL data.
- `public/portrait.jpg`, `public/Nishal_Pandit_Resume.pdf` and `public/brand_mockups.jpg`: existing uploaded assets.
- Source 2 Destination and Nainjyoti show interactive conceptual system maps because matching screenshots were not included. Draftly is an explicitly labelled local demo, not the real application and not a persistent editor. The supplied `optical.png` depicted an unrelated marketplace and has been excluded from this version. The older unrelated dashboard screenshots were excluded.
- Review all case-study information and repository visibility before publishing. Google Fonts are loaded remotely, with local system fallbacks.

## Motion and accessibility

Two-line name masthead with masked entrance, real portrait in a three-column editorial layout, subtle spring portrait parallax, animated engineering accordions, compact index dropdown, scroll progress, sticky project index, selectable system maps, Draftly JSON debounce demo, repository filter transitions, keyboard-operable contribution heatmap, command palette and native modal dialogs. Reduced motion disables nonessential transforms and animations. No performance benchmark has been conducted.

## Validation status

The existing dependency lock and deployment workflow are retained. The design layer lives in `src/archive.css`; shared interactive component styles remain in `src/index.css`. Dependency installation could not complete in the authoring environment because required npm packages were not cached and registry requests timed out. Run the commands above to verify the production build and perform a browser/device check before publishing.

## V4 — Kinetic Archive
- The reference-matched three-column hero remains intact, with scroll-linked masthead movement.
- `ScrollText.jsx` implements scrubbed word-level masked reveals using Framer Motion `useScroll`/`useTransform` instead of triggering a single entrance animation. The same progress reverses when scrolling back. The contact headline uses a shorter reveal window so it finishes near the bottom. Reduced-motion users receive static, visible text; screen readers receive a single unsplit string.
- Selected Work is a full-width sequence of alternating editorial spreads, with a sticky project tab bar, active-project indicator, animated stage parallax, case-study dialogs and direct repository links.
- Source 2 Destination now has a custom interactive kiosk/control-plane schematic; Nainjyoti has an illustrated optical workflow. These are conceptual demos, not screenshots. Draftly retains the local editor/debounce demo; Smart Flex retains the supplied artwork. All four include selectable system maps.
- No dependencies added. Existing portrait, resume, 2026 data and GitHub Pages workflow retained.
- Validation: source JSX/JS and CSS syntax checked; npm dependency installation timed out in this environment, so production build, browser layout and performance are not verified. Run `npm ci && npm run build`, then `npm run preview` locally to validate.

## V5 — Cinematic Archive

- Preserves the reference masthead and three-column portrait composition; updates the hierarchy, contrast, navigation, panel grid, and portrait framing.
- Hero entrance: individual character masks, line masks for profile copy, image clipping reveal, staggered engineering rows. Scroll: title translation/compression and portrait depth, with mouse-only spring parallax.
- Selected Work: native sticky vertical-to-horizontal gallery on fine-pointer screens at least 1150 × 820 CSS pixels; project index buttons, previous/next, progress, skip link, and command-palette hash routing. Narrow, short, touch and reduced-motion screens use the vertical V4 chapters. The project visuals retain their interactive demos and case study dialogs.
- No new packages. CSS import order is explicit so archive styling overrides the original stylesheet consistently. No custom scroll hijacking or WebGL.
- Validation: source syntax and CSS parsing performed; npm offline install failed (missing cached dependency). Production build, browser rendering, accessibility behavior and frame rate still need local testing. Run `npm ci`, `npm run dev`, and `npm run build` on a network-enabled machine. This is a source archive, not a deployed website.
