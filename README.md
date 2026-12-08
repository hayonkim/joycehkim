# Joyce Hayon Kim — Portfolio

Personal portfolio of Joyce Hayon Kim (김하연): video, social media and archive research.
Built with Next.js (pages router) and plain CSS, deployed on Netlify.

## Pages

- `/` — hero, selected work (5 projects)
- `/work/walking-into-nostalgia` — immersive media performance, 2026.08
- `/work/judson-church` — documentary short (65%), 2025
- `/work/love-factory` — spec MD package, AI-assisted, 2026
- `/work/emu-war` — AI history short, 60s, 2026
- `/work/the-dance` — archive research for a feature documentary, 2026
- `/about` — profile, strengths, education, tools, links
- `/experience` — full production / editorial / social record

## Languages

Every string is bilingual. Both languages are in the HTML and the active one is
selected by `<html data-lang="en|ko">`, so the KR / EN switch in the top bar is
instant and needs no reload. `_document.tsx` sets the attribute from
`localStorage` before first paint.

## Assets

- `public/images/portrait.webp` — hero / about portrait (rotated upright from the
  original, cropped 4:5)
- `public/images/nostalgia/*` — Walking into Nostalgia, August 2026
- `public/images/{judson,lovefactory,emu,dance}/*` — project stills
- `public/media/*` — Love Factory teaser and theme, Emu War short
- `public/fonts/Pretendard-*.woff2` — Korean, subset to the glyphs this site uses.
  **If you add Korean copy, subset the font again** or the new characters will fall
  back to the system Korean font:

  ```bash
  npm run build
  python3 scripts/subset-korean-font.py   # needs `pyftsubset` (fonttools)
  ```

  The script reads every prerendered page in `.next/server/pages`, collects the
  characters, and rewrites the three weight files (about 48 KB each). The full
  Pretendard OTFs are downloaded into `.tmp-fonts/` once and are not committed.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Deploys from `main` via Netlify (`netlify.toml` + `@netlify/plugin-nextjs`).

AI-generated work (Love Factory, The Great Emu War) is labelled in the interface;
no real artist likeness or brand logo is used.
