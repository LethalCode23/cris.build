import Link from "next/link";
import type { NavContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = {
  lang: Locale;
  brand: string;
  nav: NavContent;
  /** Ruta de la página sin el idioma ("/projects/sweetnest"), para que el cambio de idioma la conserve. */
  path?: string;
  /** Flota sobre el banner: usa vidrio. Sobre fondo liso va con `surface`. */
  floating?: boolean;
};

const linkClass =
  "inline-flex min-h-11 shrink-0 items-center rounded-full px-1.5 max-[374px]:px-1 text-[16px] whitespace-nowrap font-semibold text-muted transition-colors duration-200 hover:text-foreground sm:px-4";

/** Menú: vidrio sobre el banner, `surface` sobre fondo liso (DESIGN.md → Vidrio). */
export function Header({ lang, brand, nav, path, floating = false }: Props) {
  return (
    <header
      className={cn(
        "flex items-center justify-between gap-1 rounded-full py-1 pr-1 pl-1 sm:pl-2",
        floating ? "glass" : "border border-border bg-surface",
      )}
    >
      <Link
        href={`/${lang}`}
        aria-label={nav.home}
        className="inline-flex min-h-11 items-center rounded-full px-2.5 max-[374px]:px-2 text-[18px] sm:px-3 font-semibold tracking-[-0.02em] text-foreground"
      >
        {brand}
      </Link>
      <nav aria-label={nav.label} className="flex items-center">
        <Link href={`/${lang}#proyectos`} className={linkClass}>
          {nav.projects}
        </Link>
        <Link href={`/${lang}#hoja-de-vida`} className={linkClass}>
          {nav.resume}
        </Link>
        <LanguageSwitch lang={lang} path={path} label={nav.switchLanguage} />
      </nav>
    </header>
  );
}
