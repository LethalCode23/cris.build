import Link from "next/link";
import { locales, type Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  /** Ruta de la página sin el idioma. Vacía en el inicio. */
  path?: string;
  /** Nombre accesible: "Ver en inglés". */
  label: string;
};

/** Link al otro idioma. Muestra la sigla del idioma al que lleva. */
export function LanguageSwitch({ lang, path = "", label }: Props) {
  const target = locales.find((l) => l !== lang) ?? lang;

  const code = target.toUpperCase();

  return (
    <Link
      href={`/${target}${path}`}
      hrefLang={target}
      aria-label={`${code}, ${label}`}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-[16px] font-semibold text-foreground transition-colors duration-200 hover:bg-glass-border sm:px-4"
    >
      {code}
    </Link>
  );
}
