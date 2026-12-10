import type { Locale, RouteKey } from "../lib/i18n";
import { locales } from "../lib/i18n";

export function localeStaticPaths(includeDefault = true) {
  return locales
    .filter((locale) => includeDefault || locale !== "fa")
    .map((locale) => ({ params: { locale } }));
}

export type PageDef = {
  route: RouteKey;
  locale: Locale;
};
