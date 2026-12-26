import Link from "next/link";
import { locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  lang: Locale;
  /** Ruta de la página sin el idioma. Vacía en el inicio. */
  path?: string;
  /** Aviso para lectores de pantalla: "Ver en inglés". */
  label: string;
  className?: string;
};

/** Link al otro idioma. Muestra la sigla del idioma al que lleva y, desde `xl`, también la del actual. */
export function LanguageSwitch({ lang, path = "", label, className }: Props) {
  const target = locales.find((l) => l !== lang) ?? lang;

  return (
    <Link
      href={`/${target}${path}`}
      hrefLang={target}
      className={cn(
        "group inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-3 rounded-full px-3 text-[16px] sm:px-4",
        "font-semibold text-foreground transition-colors duration-200 max-xl:hover:bg-glass-border",
        className,
      )}
    >
      <span aria-hidden="true" className="transition-colors duration-200 group-hover:text-muted group-focus-visible:text-muted max-xl:hidden">
        {lang.toUpperCase()}
      </span>
      <span className="transition-colors duration-200 group-hover:text-foreground group-focus-visible:text-foreground xl:font-normal xl:text-muted">
        {target.toUpperCase()}
      </span>
      <span className="sr-only">{`, ${label}`}</span>
    </Link>
  );
}
