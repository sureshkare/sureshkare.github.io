# Suresh Kare · Portfolio

Single-page developer portfolio built with React, TypeScript, Vite, Tailwind CSS v4 and shadcn/ui-style components (Radix UI). Light and dark mode, animated network hero, reduced-motion support.

Live: https://sureshkare.github.io/

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
```

All content lives in `src/data/portfolio.ts`. The resume download is `public/Suresh_Kare_Resume.pdf`.

## Deploy

Every push to `main` builds and publishes to GitHub Pages via `.github/workflows/deploy.yml`.
