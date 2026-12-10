import { defaultLocale, type Locale } from "./locales";

/** Network identities for the four-site suite. URLs live here, not in UI catalogs. */
export const siteOrigins = {
  mother: "https://climbingschool.ir",
  alpine: "https://logbook.rocks",
  sport: "https://sportclimbing.ir",
  ski: "https://skibergsteigen.ir",
} as const;

/** Partner credit in the site footer (exact brand spelling). */
export const partnerOrigin = "https://www.kavehrs.com" as const;

export type SiteId = keyof typeof siteOrigins;
export type UnitId = Exclude<SiteId, "mother">;

/**
 * Routes verified on each unit repo's `main` `src/pages` (and live 200 checks)
 * on 2026-12-10. Do not invent paths outside this inventory.
 */
export const unitRouteKeys = [
  "home",
  "about",
  "contact",
  "courses",
  "disciplines",
  "news",
  "programs",
  "reports",
  "archive",
  "account",
] as const;

export type UnitRouteKey = (typeof unitRouteKeys)[number];

export const unitRoutes: Record<UnitId, readonly UnitRouteKey[]> = {
  alpine: [
    "home",
    "about",
    "contact",
    "courses",
    "disciplines",
    "news",
    "programs",
    "reports",
    "archive",
    "account",
  ],
  sport: [
    "home",
    "about",
    "contact",
    "courses",
    "disciplines",
    "news",
    "programs",
    "reports",
  ],
  ski: [
    "home",
    "about",
    "contact",
    "courses",
    "disciplines",
    "news",
    "programs",
    "reports",
  ],
};

/** Path segment per unit route (same slug in every locale; only prefix differs). */
export const unitRoutePaths: Record<UnitRouteKey, string> = {
  home: "",
  about: "about",
  contact: "contact",
  courses: "courses",
  disciplines: "disciplines",
  news: "news",
  programs: "programs",
  reports: "reports",
  archive: "archive",
  account: "account",
};

/** Deep-link targets the mother hub uses toward each unit. */
export const hubUnitDeepLinks = [
  "disciplines",
  "courses",
  "programs",
  "reports",
] as const satisfies readonly UnitRouteKey[];

export function isUnitId(value: string): value is UnitId {
  return value === "alpine" || value === "sport" || value === "ski";
}

export function unitHasRoute(unit: UnitId, route: UnitRouteKey): boolean {
  return (unitRoutes[unit] as readonly string[]).includes(route);
}

export function unitLocalePath(
  locale: Locale,
  route: UnitRouteKey = "home",
): string {
  const segment = unitRoutePaths[route];
  if (locale === defaultLocale) {
    return segment ? `/${segment}/` : "/";
  }
  return segment ? `/${locale}/${segment}/` : `/${locale}/`;
}

/**
 * Absolute URL on a unit site. Falls back to that unit's language home when the
 * requested route is not in the verified inventory.
 */
export function unitUrl(
  unit: UnitId,
  locale: Locale,
  route: UnitRouteKey = "home",
): string {
  const effective = unitHasRoute(unit, route) ? route : "home";
  return `${siteOrigins[unit]}${unitLocalePath(locale, effective)}`;
}

/** Every absolute URL the mother hub should emit for a locale. */
export function hubCrossSiteUrls(locale: Locale): string[] {
  const units: UnitId[] = ["alpine", "sport", "ski"];
  const urls: string[] = [];
  for (const unit of units) {
    urls.push(unitUrl(unit, locale, "home"));
    for (const route of hubUnitDeepLinks) {
      urls.push(unitUrl(unit, locale, route));
    }
  }
  return urls;
}
