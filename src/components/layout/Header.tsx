import Link from "next/link";
import type { NavContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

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
  "relative inline-flex min-h-11 shrink-0 items-center rounded-full px-1.5 max-[374px]:px-1 text-[16px] whitespace-nowrap font-semibold text-muted transition-colors duration-200 hover:text-foreground sm:px-4 md:max-lg:px-2.5 xl:min-h-12 " +
  "after:absolute after:bottom-1.5 after:left-1/2 after:size-[5px] after:-translate-x-1/2 after:scale-0 after:rounded-full after:bg-foreground after:transition-[scale] after:duration-200 " +
  "hover:after:scale-100 focus-visible:after:scale-100 aria-[current=page]:after:scale-100";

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
          className={cn(linkClass, "aria-[current=page]:text-foreground max-xl:hidden")}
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

      <div className="flex items-center gap-2.5 max-lg:gap-1 xl:justify-self-end">
        <LanguageSwitch
          lang={lang}
          path={path}
          label={nav.switchLanguage}
          className={floating ? "xl:glass" : "xl:border xl:border-border xl:bg-surface"}
        />
        {/* Debajo de `md` va en el pie: aquí no cabe a 360 px (DT-007). */}
        <div className="max-md:hidden">
          <ThemeSwitch
            {...nav.theme}
            className={cn("max-xl:hover:bg-glass-border", floating ? "xl:glass" : "xl:border xl:border-border xl:bg-surface")}
          />
        </div>
        {cv.href && (
          <Button href={cv.href} download className="whitespace-nowrap max-md:hidden max-lg:px-4">
            {cv.label}
          </Button>
        )}
      </div>
    </header>
  );
}
