import Link from "next/link";
import type { NavContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = {
  lang: Locale;
  brand: string;
  nav: NavContent;
};

const linkClass =
  "inline-flex min-h-11 shrink-0 items-center rounded-full px-2 text-[16px] whitespace-nowrap font-semibold text-muted transition-colors duration-200 hover:text-foreground sm:px-4";

/** Menú de vidrio: flota sobre el banner (DESIGN.md → Vidrio). */
export function Header({ lang, brand, nav }: Props) {
  return (
    <header className="glass flex items-center justify-between gap-1 rounded-full py-1 pr-1 pl-1 sm:pl-2">
      <Link
        href={`/${lang}`}
        aria-label={nav.home}
        className="inline-flex min-h-11 items-center rounded-full px-2.5 text-[18px] sm:px-3 font-semibold tracking-[-0.02em] text-foreground"
      >
        {brand}
      </Link>
      <nav aria-label={nav.label} className="flex items-center">
        <a href="#proyectos" className={linkClass}>
          {nav.projects}
        </a>
        <a href="#hoja-de-vida" className={linkClass}>
          {nav.resume}
        </a>
        <LanguageSwitch lang={lang} label={nav.switchLanguage} />
      </nav>
    </header>
  );
}
