# Mother-site architecture (phase 1)

Authoritative owner brief: Project store `docs/site-brief-fa.md` (Persian verbatim). Unit wording: `internal/brief-wording.md` + `internal/unit-translations.md`. Survey notes: Project store `internal/survey-and-architecture.md`.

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

## Listing content

`src/data/listings.ts` — listing titles and links only. No invented dates, prices, capacity, levels, contacts, or named instructors.

## Library

`scripts/sync-library.mjs` → `src/data/library.json` (+ fallback). Search UI: `LibraryExplorer.astro`.
