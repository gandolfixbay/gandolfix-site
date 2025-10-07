# GandolFix — Home Solutions (Bay Area)

A high-conversion, English-only landing page optimized for Bay Area homeowners. Built with React + Vite + Tailwind. Ready for Vercel.

## Quick Start (local)
1. Install Node.js 18+
2. `npm install`
3. `npm run dev`

## Build
`npm run build`

## Deploy to Vercel (recommended)
- Web UI:
  1. Create a new Vercel project, import this folder.
  2. Framework: **Other** (or Vite). Build Command: `npm run build`. Output Dir: `dist`.
  3. Add `vercel.json` (already included). Deploy.

- CLI:
  ```bash
  npm i -g vercel
  vercel
  vercel --prod
  ```

## Customize
- Update contact info in `src/App.tsx` (brand object).
- Replace gallery placeholders with real images.
