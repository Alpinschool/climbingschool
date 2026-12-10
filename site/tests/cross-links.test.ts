import { describe, expect, it } from "vitest";
import { locales } from "../packages/tcs-shared/locales";
import {
  hubCrossSiteUrls,
  hubUnitDeepLinks,
  siteOrigins,
  unitHasRoute,
  unitLocalePath,
  unitRoutes,
  unitUrl,
  type UnitId,
} from "../packages/tcs-shared/sites";
import { getMessages } from "../packages/tcs-shared/i18n";
import {
  listingCourses,
  listingPrograms,
  listingReports,
} from "../src/data/listings";

const units: UnitId[] = ["alpine", "sport", "ski"];

describe("shared site origins", () => {
  it("keeps domains out of translation catalogs", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      for (const unit of units) {
        expect((messages.units[unit] as { url?: string }).url).toBeUndefined();
      }
      expect(messages.cross.home.length).toBeGreaterThan(0);
      expect(messages.cross.disciplines.length).toBeGreaterThan(0);
    }
    expect(siteOrigins.alpine).toBe("https://logbook.rocks");
    expect(siteOrigins.sport).toBe("https://sportclimbing.ir");
    expect(siteOrigins.ski).toBe("https://skibergsteigen.ir");
  });
});

describe("hub cross-site targets", () => {
  it("only emits verified unit routes (with language fallback)", () => {
    for (const locale of locales) {
      for (const url of hubCrossSiteUrls(locale)) {
        const match = url.match(/^https:\/\/([^/]+)(\/.*)$/);
        expect(match).toBeTruthy();
        const host = match![1];
        const path = match![2];
        const unit = units.find((id) => siteOrigins[id].includes(host));
        expect(unit).toBeDefined();
        const knownPaths = unitRoutes[unit!].map((route) =>
          unitLocalePath(locale, route),
        );
        expect(knownPaths).toContain(path);
      }
    }
  });

  it("deep-links disciplines/courses/programs/reports on every unit", () => {
    for (const unit of units) {
      for (const route of hubUnitDeepLinks) {
        expect(unitHasRoute(unit, route)).toBe(true);
        expect(unitUrl(unit, "en", route)).toBe(
          `${siteOrigins[unit]}/en/${route}/`,
        );
        expect(unitUrl(unit, "fa", route)).toBe(
          `${siteOrigins[unit]}/${route}/`,
        );
      }
    }
  });

  it("falls back to unit language home for unknown routes", () => {
    expect(unitUrl("sport", "de", "archive")).toBe(
      `${siteOrigins.sport}/de/`,
    );
    expect(unitUrl("ski", "fa", "account")).toBe(`${siteOrigins.ski}/`);
  });

  it("ties listing content to existing unit pages", () => {
    for (const course of listingCourses) {
      expect(unitHasRoute(course.unit, "courses")).toBe(true);
    }
    for (const program of listingPrograms) {
      expect(unitHasRoute(program.unit, "programs")).toBe(true);
    }
    for (const report of listingReports) {
      expect(unitHasRoute(report.unit, "reports")).toBe(true);
    }
  });
});
