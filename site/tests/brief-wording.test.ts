import { describe, expect, it } from "vitest";
import { getMessages } from "../packages/tcs-shared/i18n";
import { locales, type Locale } from "../packages/tcs-shared/locales";

/** Mirrors unit-translations.md / brief-wording.md — keep in sync. */
const briefUnits: Record<
  Locale,
  Record<"alpine" | "sport" | "ski", { name: string; blurb: string }>
> = {
  fa: {
    alpine: {
      name: "واحد آلپاین",
      blurb:
        "کوهنوردی، یخ‌نوردی، درای‌تولینگ، صعودهای بلند و صعودهای میکس",
    },
    sport: {
      name: "واحد سنگ‌نوردی و صعود ورزشی",
      blurb: "سنگ‌نوردی، دیواره‌نوردی و صعودهای ورزشی",
    },
    ski: {
      name: "واحد اسکی کوهستان",
      blurb: "کوهنوردی با اسکی و اسکی",
    },
  },
  en: {
    alpine: {
      name: "Alpine unit",
      blurb:
        "mountaineering, ice climbing, dry-tooling, big/long climbs and mixed climbs",
    },
    sport: {
      name: "Rock climbing and sport climbing unit",
      blurb: "rock climbing, wall climbing and sport climbs",
    },
    ski: {
      name: "Mountain skiing unit",
      blurb: "mountaineering with skis and skiing",
    },
  },
  ar: {
    alpine: {
      name: "الوحدة الألبية",
      blurb:
        "تسلق الجبال، تسلق الجليد، الدراي تولينغ، الصعودات الطويلة والتسلق المختلط",
    },
    sport: {
      name: "وحدة تسلق الصخور والتسلق الرياضي",
      blurb: "تسلق الصخور، تسلق الجدران والتسلق الرياضي",
    },
    ski: {
      name: "وحدة التزلج الجبلي",
      blurb: "تسلق الجبال بالتزلج والتزلج",
    },
  },
  fr: {
    alpine: {
      name: "unité alpine",
      blurb:
        "alpinisme, cascade de glace, dry-tooling, grandes voies et escalades mixtes",
    },
    sport: {
      name: "unité d’escalade et d’escalade sportive",
      blurb: "escalade, escalade de paroi et escalade sportive",
    },
    ski: {
      name: "unité de ski de montagne",
      blurb: "alpinisme à skis et ski",
    },
  },
  de: {
    alpine: {
      name: "Alpin-Einheit",
      blurb:
        "Bergsteigen, Eisklettern, Drytooling, große / lange Touren und Mixedklettern",
    },
    sport: {
      name: "Einheit für Felsklettern und Sportklettern",
      blurb: "Felsklettern, Wandklettern und Sportklettern",
    },
    ski: {
      name: "Bergski-Einheit",
      blurb: "Bergsteigen mit Ski und Skifahren",
    },
  },
};

describe("brief unit wording", () => {
  it("matches unit-translations.md in every locale", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      for (const key of ["alpine", "sport", "ski"] as const) {
        expect(messages.units[key].name).toBe(briefUnits[locale][key].name);
        expect(messages.units[key].blurb).toBe(briefUnits[locale][key].blurb);
      }
      expect(messages.home.unitsHeading).toMatch(
        /سه واحد تخصصی|Three specialized units|ثلاث وحدات متخصصة|Trois unités spécialisées|Drei spezialisierte Einheiten/,
      );
      // Unit name must not use ski-mountaineering as a substitute for mountain skiing
      expect(messages.units.ski.name.toLowerCase()).not.toMatch(
        /ski mountaineering|ski-alpinisme|skibergsteigen-einheit/,
      );
    }
  });
});
