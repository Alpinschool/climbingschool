# climbingschool.ir — Tehran Climbing School (mother site)

Multilingual static site for **مدرسه کوهنوردی تهران** / Tehran Climbing School.

- Stack: Astro (static) + TypeScript + shared kit in `packages/tcs-shared`
- Locales: `fa` (default at `/`), `en`, `ar`, `fr`, `de`
- Deploy: GitHub Pages (`CNAME` → `climbingschool.ir`), workflow in `.github/workflows/deploy.yml`
- Backup of pre-rebuild Jekyll landing: branch `backup/pre-rebuild-2026-12-10`

## Run locally

```bash
npm install
npm run sync:library   # optional; also runs before build/dev
npm run dev            # http://localhost:4321
npm test
npm run build && npm run preview
```

## Shared design system / i18n

See [`docs/shared-kit.md`](docs/shared-kit.md).

## Library

Build-time sync from the public [`Alpinschool/msfi-library`](https://github.com/Alpinschool/msfi-library) manifest. Env vars documented in `.env.example`.

## Content note

Programs, courses, instructors, dates, prices, and contacts are **sample / replaceable** until the owner supplies confirmed data. No outside organizational affiliations are claimed in site copy.
