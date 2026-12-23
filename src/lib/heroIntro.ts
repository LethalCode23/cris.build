/**
 * Entrada del banner: script previo al primer pintado que usa el layout (servidor).
 * Los tiempos de la animación viven en `hooks/useHeroIntro.ts`.
 */

/** Si el hook nunca llega a montar (JS que falla o tarda), se muestra todo igual a los 6 s. */
const SAFETY_MS = 6000;

/**
 * Corre en <head> antes de pintar, en cada carga de la página, y fija `<html data-intro>`:
 * - `done` con movimiento reducido o si algo falla.
 * - `waiting` en cualquier otro caso: el CSS oculta las piezas de la entrada hasta que el video corra.
 * Sin JavaScript el atributo no existe y se ve todo, con el poster.
 */
export const INTRO_INLINE_SCRIPT = `(function(){var d=document.documentElement,s="done";try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){s="waiting"}}catch(e){}d.setAttribute("data-intro",s);if(s==="waiting"){setTimeout(function(){if(d.getAttribute("data-intro")==="waiting"){d.setAttribute("data-intro","done")}},${SAFETY_MS})}})();`;
