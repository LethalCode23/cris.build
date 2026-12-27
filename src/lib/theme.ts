/**
 * Modo claro y oscuro. El modo vive en `<html data-theme>`: los colores cambian en `styles/tokens.css` y las clases
 * `light:` responden al mismo atributo. Sin JavaScript no hay atributo y queda el oscuro.
 */

export type Theme = "light" | "dark";

/** Clave de `localStorage`. Solo existe si la persona eligió un modo con el botón. */
const STORAGE_KEY = "theme";

/**
 * Corre en <head> antes de pintar, para que no haya destello. Orden: lo guardado (si es un modo válido) y, si no, el del equipo.
 * Hace lo mismo que `resolveTheme`.
 */
export const THEME_INLINE_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)})();`;

/** El modo que se está viendo. */
export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** El modo que corresponde: lo guardado y, si no, el del equipo. */
export function resolveTheme(): Theme {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Almacenamiento bloqueado: manda el equipo.
  }
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Almacenamiento bloqueado: el modo dura hasta que se recargue la página.
  }
}
