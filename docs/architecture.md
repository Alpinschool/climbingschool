# Mother-site architecture (phase 1)

Authoritative owner brief: Project store `docs/site-brief.md`. Survey notes: Project store `internal/survey-and-architecture.md`.

## Stack

Astro 7 static output → `dist/`, published with GitHub Pages. `public/CNAME` keeps `climbingschool.ir`. `public/.nojekyll` ensures asset paths are served as-is.

Legacy Cloudflare Pages (`wrangler.toml`) from the previous Jekyll landing is removed; GitHub Pages is the deployment path going forward.

## Routing

| Locale | Prefix | Direction |
| --- | --- | --- |
| fa | `/` | RTL |
| en | `/en/` | LTR |
| ar | `/ar/` | RTL |
| fr | `/fr/` | LTR |
| de | `/de/` | LTR |

Page views live in `src/views/*`; thin stubs under `src/pages/` select the locale.

## Extractable kit

`packages/tcs-shared` — see `docs/shared-kit.md`.

## Sample content

`src/data/sample.ts` — all marked sample. UI shows badges/notices.

## Library

`scripts/sync-library.mjs` → `src/data/library.json` (+ fallback). Search UI: `LibraryExplorer.astro`.
