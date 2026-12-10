import type { Locale } from "../locales";
import ar from "./ar.json";
import de from "./de.json";
import en from "./en.json";
import fa from "./fa.json";
import fr from "./fr.json";

export type Messages = typeof fa;

const catalogs: Record<Locale, Messages> = { fa, en, ar, fr, de };

export function getMessages(locale: Locale): Messages {
  return catalogs[locale] ?? catalogs.fa;
}

export function tReplace(
  template: string,
  vars: Record<string, string | number>,
): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
