import Link from "next/link";
import { locales, type Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  /** Nombre accesible: "Ver en inglés". */
  label: string;
};

/** Link al otro idioma. Muestra la sigla del idioma al que lleva. */
export function LanguageSwitch({ lang, label }: Props) {
  const target = locales.find((l) => l !== lang) ?? lang;

  return (
    <Link
      href={`/${target}`}
      hrefLang={target}
      lang={target}
      aria-label={label}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 sm:px-4text-[16px] font-semibold text-foreground transition-colors duration-200 hover:bg-glass-border"
    >
      {target.toUpperCase()}
    </Link>
  );
}
