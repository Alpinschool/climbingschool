# climbingschool.ir

Mother site for Tehran Climbing School. Astro source lives in `site/`; the repository **root** is the GitHub Pages publish tree (legacy `main` `/`).

```bash
cd site
npm install
npm run dev
npm test
npm run build
# sync to repo root for Pages:
cp -a dist/. ../
# (prefer the GitHub Action which commits the root publish)
```
