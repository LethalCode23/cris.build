"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { applyTheme, getTheme, resolveTheme, saveTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Props = {
  /** Nombre accesible en modo oscuro: "Cambiar a modo claro". */
  toLight: string;
  /** Nombre accesible en modo claro: "Cambiar a modo oscuro". */
  toDark: string;
  className?: string;
};

/** Lo máximo que se espera el poster del otro modo antes de cambiar. */
const POSTER_WAIT_MS = 300;

/**
 * El poster del modo que no se ve no se ha descargado: se pide antes, para que el banner no quede un momento sin foto.
 * Puede haber más de un banner: al cambiar de idioma, Next conserva oculta la página anterior.
 */
function loadPosters(theme: Theme): Promise<unknown> {
  const posters = document.querySelectorAll<HTMLImageElement>(`[data-hero-poster="${theme}"]`);
  return Promise.all(
    Array.from(posters, (poster) => {
      poster.loading = "eager";
      return poster.decode().catch(() => undefined);
    }),
  );
}

/**
 * Botón de modo claro y oscuro. Van los dos iconos y los dos textos, y el CSS muestra el que toca según `<html data-theme>`:
 * así el HTML del servidor sirve para los dos modos. Sin JavaScript no aparece (`globals.css`).
 */
export function ThemeSwitch({ toLight, toDark, className }: Props) {
  // Hacia dónde va un cambio que todavía espera el poster.
  const pending = useRef<Theme | null>(null);

  // React puede volver a crear <html> y borrarle lo que puso el script del <head>: se repone antes de pintar.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.theme) applyTheme(resolveTheme());
  }, []);

  const prepare = () => {
    void loadPosters(getTheme() === "light" ? "dark" : "light");
  };

  const toggle = async () => {
    if (pending.current) return;
    const next: Theme = getTheme() === "light" ? "dark" : "light";
    pending.current = next;
    saveTheme(next);
    await Promise.race([loadPosters(next), new Promise((resolve) => setTimeout(resolve, POSTER_WAIT_MS))]);
    // El video es de un solo modo: termina la entrada y queda el poster nuevo, que es el mismo fotograma.
    document.documentElement.setAttribute("data-intro", "done");
    document.querySelectorAll("[data-hero-media]").forEach((media) => media.removeAttribute("data-video"));
    applyTheme(next);
    pending.current = null;
  };

  const iconClass = "size-5 transition-[rotate] duration-200 motion-safe:group-hover:rotate-12";

  return (
    <button
      type="button"
      data-theme-switch=""
      onClick={toggle}
      onPointerEnter={prepare}
      onFocus={prepare}
      className={cn(
        "group size-11 shrink-0 cursor-pointer place-items-center rounded-full text-foreground",
        "transition-[background-color,scale] duration-200 motion-safe:active:scale-95",
        className,
      )}
    >
      <Sun aria-hidden="true" strokeWidth={1.8} className={cn(iconClass, "light:hidden")} />
      <Moon aria-hidden="true" strokeWidth={1.8} className={cn(iconClass, "not-light:hidden")} />
      <span className="sr-only light:hidden">{toLight}</span>
      <span className="sr-only not-light:hidden">{toDark}</span>
    </button>
  );
}
