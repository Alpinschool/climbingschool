import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  localeMeta,
  localePath,
  locales,
  switchLocalePath,
} from "../packages/tcs-shared/locales";
import { getMessages } from "../packages/tcs-shared/i18n";

describe("locale routing", () => {
  it("keeps Persian at the domain root", () => {
    expect(defaultLocale).toBe("fa");
    expect(localePath("fa", "home")).toBe("/");
    expect(localePath("fa", "library")).toBe("/library/");
  });

  it("prefixes non-default locales", () => {
    expect(localePath("en", "home")).toBe("/en/");
    expect(localePath("ar", "contact")).toBe("/ar/contact/");
    expect(switchLocalePath("de", "programs")).toBe("/de/programs/");
  });

  it("marks fa/ar as RTL and others as LTR", () => {
    expect(localeMeta.fa.dir).toBe("rtl");
    expect(localeMeta.ar.dir).toBe("rtl");
    expect(localeMeta.en.dir).toBe("ltr");
    expect(localeMeta.fr.dir).toBe("ltr");
    expect(localeMeta.de.dir).toBe("ltr");
  });
});

describe("translation catalogs", () => {
  it("exposes catalogs for every locale", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      expect(messages.meta.siteName.length).toBeGreaterThan(0);
      expect(messages.nav.library.length).toBeGreaterThan(0);
      expect((messages as { sample?: unknown }).sample).toBeUndefined();
    }
  });

  it("keeps the Kavehrs footer credit wording per locale", () => {
    const conjunctions = {
      fa: "و",
      en: "and",
      ar: "و",
      fr: "et",
      de: "und",
    } as const;
    for (const locale of locales) {
      const messages = getMessages(locale);
      expect(messages.footer.partner).toBe("Kavehrs.com");
      expect(messages.footer.and).toBe(conjunctions[locale]);
      expect((messages.footer as { rights?: string }).rights).toBeUndefined();
    }
  });
});
