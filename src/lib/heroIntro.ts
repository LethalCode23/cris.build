/**
 * Entrada del banner: piezas que comparten el layout (servidor) y `hooks/useHeroIntro.ts` (cliente).
 * Los tiempos de la animación viven en el hook; aquí solo la clave y el script previo al primer pintado.
 */

/** Marca en sessionStorage: la entrada ya se vio en esta visita. */
export const INTRO_STORAGE_KEY = "cb.intro";

/** Si el hook nunca llega a montar (JS que falla o tarda), se muestra todo igual a los 6 s. */
const SAFETY_MS = 6000;

/**
 * Corre en <head> antes de pintar y fija `<html data-intro>`:
 * - `done` con movimiento reducido, si la entrada ya se vio o si algo falla.
 * - `waiting` en cualquier otro caso: el CSS oculta las piezas de la entrada hasta que el video corra.
 * Sin JavaScript el atributo no existe y se ve todo, con el poster.
 */
export const INTRO_INLINE_SCRIPT = `(function(){var d=document.documentElement,s="done";try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&sessionStorage.getItem("${INTRO_STORAGE_KEY}")!=="1"){s="waiting"}}catch(e){}d.setAttribute("data-intro",s);if(s==="waiting"){setTimeout(function(){if(d.getAttribute("data-intro")==="waiting"){d.setAttribute("data-intro","done")}},${SAFETY_MS})}})();`;
