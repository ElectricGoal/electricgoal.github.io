# TuH (@ElectricGoal) — Personal Site

Personal portfolio for **TuH** (`@ElectricGoal`), styled after [ChatY2K](https://chaty2k.com) (classic Windows 95 / 1999 retro web aesthetics) with a 4-season Y2K pixel particle switcher.

## Stack

- **Vite** + **Tailwind CSS v4**
- Vanilla ES modules (zero frontend framework overhead)
- Deployed with **GitHub Pages** at <https://electricgoal.github.io/>

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy

Every push to `main` builds the site and publishes `dist/` to GitHub Pages (`.github/workflows/pages.yml`). Node `22` is pinned via `.node-version`.

## Pages

- `/`: the homepage (`index.html`, `src/`).
- `/flung-8b-engine/`: the report for [flung-8b-engine](https://github.com/ElectricGoal/flung-8b-engine), static files in `public/flung-8b-engine/`.
