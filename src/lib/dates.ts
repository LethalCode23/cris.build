import type { YearMonth } from "@/content/types";
import type { Locale } from "./i18n";

/** "2026-07" → "jul 2026" en español, "Jul 2026" en inglés. */
export function formatMonth(value: YearMonth, locale: Locale): string {
  const [year, month] = value.split("-").map(Number);
  // En UTC, para que la zona horaria del servidor no corra la fecha al mes anterior.
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1)),
  );
}
