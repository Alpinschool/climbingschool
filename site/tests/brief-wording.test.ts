import { describe, expect, it } from "vitest";
import { getMessages } from "../packages/tcs-shared/i18n";
import { locales, type Locale } from "../packages/tcs-shared/locales";

/** Mirrors /cursor/stores/.../internal/brief-wording.md — keep in sync. */
const briefUnits: Record<
  Locale,
  Record<"alpine" | "sport" | "ski", { name: string; blurb: string }>
> = {
  fa: {
    alpine: {
      name: "واحد آلپی",
      blurb:
        "کوهنوردی، یخ‌نوردی، درای‌تولینگ، صعودهای بلند، صعود ترکیبی",
    },
    sport: {
      name: "واحد سنگ‌نوردی ورزشی",
      blurb: "سنگ‌نوردی، دیواره، مسیرهای ورزشی",
    },
    ski: {
      name: "واحد کوهنوردی با اسکی",
      blurb: "کوهنوردی با اسکی، اسکی",
    },
  },
  en: {
    alpine: {
      name: "Alpine unit",
      blurb:
        "mountaineering, ice climbing, dry-tooling, big/long climbs, mixed climbs",
    },
    sport: {
      name: "Sport climbing unit",
      blurb: "rock climbing, wall climbing, sport climbs",
    },
    ski: {
      name: "Ski mountaineering unit",
      blurb: "mountaineering with skis, skiing",
    },
  },
  ar: {
    alpine: {
      name: "الوحدة الألبية",
      blurb:
        "تسلق الجبال، تسلق الجليد، الدراي تولينغ، الصعودات الطويلة، التسلق المختلط",
    },
    sport: {
      name: "وحدة التسلق الرياضي",
      blurb: "تسلق الصخور، التسلق على الجدار، المسارات الرياضية",
    },
    ski: {
      name: "وحدة تسلق الجبال بالتزلج",
      blurb: "تسلق الجبال بالتزلج، التزلج",
    },
  },
  fr: {
    alpine: {
      name: "unité alpine",
      blurb:
        "alpinisme, cascade de glace, dry-tooling, grandes voies, escalade mixte",
    },
    sport: {
      name: "unité d’escalade sportive",
      blurb: "escalade, escalade en salle, voies sportives",
    },
    ski: {
      name: "unité de ski-alpinisme",
      blurb: "ski-alpinisme, ski",
    },
  },
  de: {
    alpine: {
      name: "Alpin-Einheit",
      blurb:
        "Bergsteigen, Eisklettern, Drytooling, große / lange Touren, Mixedklettern",
    },
    sport: {
      name: "Sportkletter-Einheit",
      blurb: "Felsklettern, Hallenklettern, Sportrouten",
    },
    ski: {
      name: "Skibergsteigen-Einheit",
      blurb: "Bergsteigen mit Ski, Skifahren",
    },
  },
};

describe("brief unit wording", () => {
  it("matches brief-wording.md names and field lists in every locale", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      for (const key of ["alpine", "sport", "ski"] as const) {
        expect(messages.units[key].name).toBe(briefUnits[locale][key].name);
        expect(messages.units[key].blurb).toBe(briefUnits[locale][key].blurb);
      }
      expect(messages.nav.units.toLowerCase()).not.toContain("section");
      expect(messages.nav.units).not.toMatch(/بخش|قسم|Fachbereich/i);
    }
  });
});
