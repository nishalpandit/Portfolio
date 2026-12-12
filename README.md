# Nihal Kumar Pandit · 2026 Portfolio

A React portfolio built with Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, Drei, postprocessing, and Lenis. The UI is data-led from `src/data/portfolio2026.js`; the project list and cached GitHub activity are restricted to 2026.

## Local development

```sh
npm ci
npm run dev
```

Create a production bundle with `npm run build`, then preview it with `npm run preview`.

## GitHub Pages

The app is built with `/Portfolio/` as its Vite base path. Pushing to `main` runs `.github/workflows/deploy.yml`, builds `dist/`, and deploys the artifact to GitHub Pages. Enable GitHub Actions as the Pages deployment source in repository settings.

## GitHub activity

The 2026 contribution map is a cached GitHub GraphQL snapshot recorded in `src/data/portfolio2026.js`. Public push activity refreshes from the GitHub REST API and falls back to the snapshot commits if the API is unavailable or rate-limited.
