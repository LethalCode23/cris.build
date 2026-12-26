import Link from "next/link";
import type { NavContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = {
  lang: Locale;
  brand: string;
  nav: NavContent;
  /** PDF de la hoja de vida. Sin `href` no hay botón. */
  cv: { href?: string; label: string };
  /** Ruta de la página sin el idioma ("/projects/sweetnest"), para que el cambio de idioma la conserve. */
  path?: string;
  /** Flota sobre el banner: usa vidrio. Sobre fondo liso va con `surface`. */
  floating?: boolean;
};

const linkClass =
  "relative inline-flex min-h-11 shrink-0 items-center rounded-full px-1.5 max-[374px]:px-1 text-[16px] whitespace-nowrap font-semibold text-muted transition-colors duration-200 hover:text-foreground sm:px-4 xl:min-h-12";

/**
 * Menú. Debajo de `xl` es una sola píldora con lo esencial; desde `xl` la marca y las acciones van sueltas a los lados
 * y solo los enlaces van en la píldora del centro. Vidrio sobre el banner, `surface` sobre fondo liso.
 */
export function Header({ lang, brand, nav, cv, path, floating = false }: Props) {
  return (
    <header
      className={cn(
        "flex items-center gap-1 max-xl:rounded-full max-xl:py-1 max-xl:pr-1 max-xl:pl-1 sm:max-xl:pl-2",
        "xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-6",
        floating ? "max-xl:glass" : "max-xl:border max-xl:border-border max-xl:bg-surface",
      )}
    >
      <Link
        href={`/${lang}`}
        aria-label={nav.home}
        className="inline-flex min-h-11 items-center rounded-full px-2.5 text-[18px] font-semibold tracking-[-0.02em] text-foreground max-[374px]:px-2 sm:px-3 xl:justify-self-start xl:rounded-sm xl:px-0 xl:text-[25px] xl:tracking-[-0.03em]"
      >
        {brand}
      </Link>

      <nav
        aria-label={nav.label}
        className={cn(
          "ml-auto flex items-center xl:ml-0 xl:rounded-full xl:px-2",
          floating ? "xl:glass" : "xl:border xl:border-border xl:bg-surface",
        )}
      >
        <Link
          href={`/${lang}`}
          aria-current={floating ? "page" : undefined}
          className={cn(
            linkClass,
            "max-xl:hidden",
            "aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:left-1/2 aria-[current=page]:after:size-[5px] aria-[current=page]:after:-translate-x-1/2 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-foreground",
          )}
        >
          {nav.start}
        </Link>
        <Link href={`/${lang}#proyectos`} className={linkClass}>
          {nav.projects}
        </Link>
        <Link href={`/${lang}#hoja-de-vida`} className={linkClass}>
          {nav.resume}
        </Link>
        <a href="#contacto" className={cn(linkClass, "max-md:hidden")}>
          {nav.contact}
        </a>
      </nav>

      <div className="flex items-center gap-2.5 xl:justify-self-end">
        <LanguageSwitch
          lang={lang}
          path={path}
          label={nav.switchLanguage}
          className={floating ? "xl:glass" : "xl:border xl:border-border xl:bg-surface"}
        />
        {cv.href && (
          <Button href={cv.href} download className="max-md:hidden">
            {cv.label}
          </Button>
        )}
      </div>
    </header>
  );
}
