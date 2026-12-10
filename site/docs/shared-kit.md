# Shared design system & i18n kit (`packages/tcs-shared`)

Phase 2 unit sites (`logbook.rocks`, `sportclimbing.ir`, `skibergsteigen.ir`) should reuse this kit instead of inventing a parallel visual/i18n layer.

## What to copy or link

```
packages/tcs-shared/
  locales.ts          # locale list, RTL/LTR, route keys, path helpers
  i18n/
    fa.json en.json ar.json fr.json de.json
    index.ts          # getMessages()
  styles/
    tokens.css        # color, type, space, motion tokens (--tcs-*)
    base.css          # reset, fonts, buttons, cards, status panels
```

Mother-site wiring examples live in:

- `src/lib/i18n.ts` — re-exports the shared package
- `src/components/LanguageSwitcher.astro`
- `src/layouts/BaseLayout.astro` — `dir`/`lang`, canonical, hreflang, OG
- `src/styles/site.css` — mother-only composition (hero, library toolbar)

## Reuse options for unit sites

1. **Copy folder** into the unit repo and import styles/helpers (fastest for separate GitHub Pages repos).
2. **Git subtree / submodule** pointing at this package path when the monorepo workflow is ready.
3. **npm workspace / private package** later (`@alpinschool/tcs-shared`) without changing token names.

Keep CSS custom property prefix `--tcs-` stable so unit themes can override accents (alpine / sport / ski) without forking components.

## i18n rules

- Default locale: `fa` at `/`
- Other locales: `/en/`, `/ar/`, `/fr/`, `/de/`
- UI strings only in JSON catalogs — not hard-coded in components
- Language switcher must map via `switchLocalePath(locale, routeKey)`
- Emit `hreflang` + `x-default` + canonical on every page

## Design tokens to override per unit

| Token | Mother default | Suggested unit tweak |
| --- | --- | --- |
| `--tcs-fir` | lichen green | keep or shift hue per unit |
| `--tcs-ice` | glacier blue | cooler for alpine, warmer for sport |
| `--tcs-rope` | tan accent | sparingly for sample badges |

Fonts: Estedad (FA/AR) ships under `public/fonts/estedad/`. Latin pair: Syne (display) + Figtree (UI).

## Library sync (mother only, optional pattern)

```bash
npm run sync:library
```

Env vars (see `.env.example`):

- `LIBRARY_MANIFEST_URL` — public manifest JSON
- `LIBRARY_FILES_BASE` — base URL for hosted files

No tokens in client code. Fallback snapshot: `src/data/library.fallback.json`.
