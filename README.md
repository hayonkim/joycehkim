# Joyce Hayon Kim — Portfolio

Personal portfolio of Joyce Hayon Kim (김하연): marketing, creative production and AI content planning.
Built with Next.js (pages router) and plain CSS, deployed on Netlify.

## Pages

- `/` — hero, selected work, capabilities, about, contact
- `/work/love-factory` — fictional fandom MD package (AI content)
- `/work/emu-war` — AI history short, episode 01
- `/work/judson-church` — short documentary (65% contribution)
- `/work/the-dance` — archive research for a feature documentary
- `/about` — profile and working principles
- `/experience` — full production / editorial / design record

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Deploys from `main` via Netlify (`netlify.toml` + `@netlify/plugin-nextjs`).

## Assets

All images and media live in `public/images` and `public/media`, optimised to WebP / H.264.
AI-generated work is labelled “Made with AI” in the interface; no real artist likeness or brand logo is used.
