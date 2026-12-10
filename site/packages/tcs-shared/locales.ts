export const locales = ["fa", "en", "ar", "fr", "de"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fa";

export const localeMeta: Record<
  Locale,
  { dir: "rtl" | "ltr"; htmlLang: string; label: string; ogLocale: string }
> = {
  fa: { dir: "rtl", htmlLang: "fa", label: "فارسی", ogLocale: "fa_IR" },
  en: { dir: "ltr", htmlLang: "en", label: "English", ogLocale: "en_US" },
  ar: { dir: "rtl", htmlLang: "ar", label: "العربية", ogLocale: "ar_SA" },
  fr: { dir: "ltr", htmlLang: "fr", label: "Français", ogLocale: "fr_FR" },
  de: { dir: "ltr", htmlLang: "de", label: "Deutsch", ogLocale: "de_DE" },
};

/** Route keys used across sites; keep stable for language switching. */
export const routeKeys = [
  "home",
  "about",
  "courses",
  "programs",
  "reports",
  "instructors",
  "news",
  "library",
  "contact",
] as const;

export type RouteKey = (typeof routeKeys)[number];

/** Path segment per route (same slug in every locale; only prefix differs). */
export const routePaths: Record<RouteKey, string> = {
  home: "",
  about: "about",
  courses: "courses",
  programs: "programs",
  reports: "reports",
  instructors: "instructors",
  news: "news",
  library: "library",
  contact: "contact",
};

export function localePath(locale: Locale, route: RouteKey = "home"): string {
  const segment = routePaths[route];
  if (locale === defaultLocale) {
    return segment ? `/${segment}/` : "/";
  }
  return segment ? `/${locale}/${segment}/` : `/${locale}/`;
}

export function switchLocalePath(
  target: Locale,
  route: RouteKey,
): string {
  return localePath(target, route);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
