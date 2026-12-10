# Widmison Francois — Personal Portfolio

Executive-grade personal site for **Widmison Francois** at [widmisonfrancois.com](https://widmisonfrancois.com).

## Stack

- Next.js (App Router, TypeScript) with `output: 'export'` for GitHub Pages
- Tailwind CSS, Framer Motion, Lucide Icons
- Live GitHub API showcase for [@Widmison](https://github.com/Widmison)
- JSON-LD Person / Organization / ProfilePage entity graph

## Develop

```bash
npm install
npm run dev
```

## Build (static)

```bash
npm run build
```

Output lands in `out/` (includes `CNAME` + `.nojekyll` from `public/`).

## Contact form

Set `NEXT_PUBLIC_WEB3FORMS_KEY` for Web3Forms submissions. Without it, the inquiry drawer falls back to `mailto:`.

## Deploy

- **GitHub Pages:** push to `main` — `.github/workflows/deploy.yml` builds and publishes `out/`
- **Vercel:** import the repo; static export works out of the box
