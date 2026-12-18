# TuH (@ElectricGoal) — Personal Site

Personal portfolio for **TuH** (`@ElectricGoal`), styled after [ChatY2K](https://chaty2k.com) (classic Windows 95 / 1999 retro web aesthetics) with a 4-season Y2K pixel particle switcher.

## Stack

- **Vite** + **Tailwind CSS v4**
- Vanilla ES modules (zero frontend framework overhead)
- Configured for **Cloudflare Pages**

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

## Deploy to Cloudflare Pages

1. Push this repo to GitHub (`ElectricGoal/mysite`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select `ElectricGoal/mysite`.
3. Use these build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Node `22` is pinned via `.node-version`, and asset caching/security headers are configured in `public/_headers`.
