// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  site: "https://climbingschool.ir",
  trailingSlash: "always",
  build: {
    // Avoid Jekyll ignoring underscore dirs on legacy GitHub Pages.
    assets: "assets",
  },
  integrations: [sitemap()],
  i18n: {
    defaultLocale: "fa",
    locales: ["fa", "en", "ar", "fr", "de"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    resolve: {
      alias: {
        "@tcs-shared": path.join(root, "packages/tcs-shared"),
      },
    },
  },
});
