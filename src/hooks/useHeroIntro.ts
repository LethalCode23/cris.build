"use client";

import { useEffect, type CSSProperties, type RefObject } from "react";
import { getTheme } from "@/lib/theme";

/**
 * Todos los tiempos de la entrada (docs/planes/completados/banner-inicio.md → Bloque C).
 * Cuentan desde el evento `playing` del video, no desde la carga de la página.
 */
const TIMINGS = {
  /**
   * El nombre se enciende mientras la persona pasa por delante. Medido en `hero.mp4`: entre más angosta la pantalla, más
   * recortado el video y más tarde aparece. El rol sale cuando el nombre termina, y la frase detrás.
   */
  name: {
    base: { startMs: 900, durationMs: 500 },
    md: { startMs: 550, durationMs: 750 },
    lg: { startMs: 150, durationMs: 750 },
  },
  /** Lo que espera la frase después del rol. */
  headlineGapMs: 120,
  /** Empieza a dibujarse el arco, con la persona ya en su lugar: antes, le cruzaría la cara. */
  arcMs: 3000,
  /** Lo que tarda cada mitad del arco. */
  arcHalfMs: 250,
  /** Aparecen las pestañas, cuando el arco llega. */
  tabsMs: 3350,
  /** Entra el primer dato. */
  statsMs: 3400,
  /** Separación entre un dato y el siguiente. */
  stepMs: 100,
  /** Aparece el carrusel. Arranca cuando termina la entrada. */
  stripMs: 3600,
  /** Duración de cada aparición. */
  durationMs: 450,
  /** Si el video no empieza a correr en este tiempo (bloqueado, lento o con error), todo pasa a su lugar. */
  timeoutMs: 3000,
} as const;

type IntroState = "waiting" | "playing" | "done";

function setIntro(state: IntroState) {
  document.documentElement.setAttribute("data-intro", state);
}

function getIntro(): string | null {
  return document.documentElement.getAttribute("data-intro");
}

/**
 * Coordina la entrada del banner, en cada carga de la página. El estado vive en `<html data-intro>` (lo fija el script de
 * `lib/heroIntro.ts` antes del primer pintado) y el CSS de `globals.css` anima según ese estado.
 *
 * @param videoRef el `<video>` del banner, sin `src` en el HTML: solo se descarga si la entrada va a correr.
 * @param darkSrc  ruta del video del modo oscuro.
 * @param lightSrc ruta del video del modo claro. Los dos duran lo mismo, así que los tiempos sirven para ambos.
 * @returns variables CSS con los tiempos, para la raíz del escenario.
 */
export function useHeroIntro(
  videoRef: RefObject<HTMLVideoElement | null>,
  darkSrc: string,
  lightSrc: string,
): CSSProperties {
  useEffect(() => {
    const video = videoRef.current;
    const state = getIntro();

    // Llegó a "playing" sin video que lo sostenga (p. ej. cambio de idioma en plena entrada): todo a su lugar.
    if (state === "playing") {
      setIntro("done");
      return;
    }
    if (state !== "waiting") return;
    if (!video) {
      setIntro("done");
      return;
    }

    const media = video.parentElement;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    // En desarrollo React monta, limpia y vuelve a montar: el play() del primer montaje se rechaza con
    // AbortError cuando el segundo cambia el src. Ese rechazo no debe disparar el fallback.
    let cancelled = false;


    // Fallback: el video no corrió. Se detiene la descarga y queda el poster.
    const fallback = () => {
      if (cancelled) return;
      cleanup();
      video.pause();
      video.removeAttribute("src");
      video.load();
      setIntro("done");
    };

    const onPlaying = () => {
      // El límite de `lib/heroIntro.ts` (6 s desde la carga) ya mostró todo: no se vuelve a ocultar.
      if (getIntro() !== "waiting") {
        fallback();
        return;
      }
      clearTimeout(timeout);
      media?.setAttribute("data-video", "played");
      setIntro("playing");
      doneTimer = setTimeout(() => {
        setIntro("done");
      }, TIMINGS.stripMs + TIMINGS.durationMs);
    };

    const timeout = setTimeout(fallback, TIMINGS.timeoutMs);

    function cleanup() {
      clearTimeout(timeout);
      video?.removeEventListener("playing", onPlaying);
      video?.removeEventListener("error", fallback);
    }

    video.addEventListener("playing", onPlaying, { once: true });
    video.addEventListener("error", fallback, { once: true });
    video.muted = true;
    video.src = getTheme() === "light" ? lightSrc : darkSrc;
    video.play().catch(fallback);

    return () => {
      // No se cambia el estado aquí: en desarrollo React monta dos veces y la entrada debe seguir.
      cancelled = true;
      cleanup();
      clearTimeout(doneTimer);
    };
  }, [videoRef, darkSrc, lightSrc]);

  return {
    "--intro-name-start-base": `${TIMINGS.name.base.startMs}ms`,
    "--intro-name-duration-base": `${TIMINGS.name.base.durationMs}ms`,
    "--intro-name-start-md": `${TIMINGS.name.md.startMs}ms`,
    "--intro-name-duration-md": `${TIMINGS.name.md.durationMs}ms`,
    "--intro-name-start-lg": `${TIMINGS.name.lg.startMs}ms`,
    "--intro-name-duration-lg": `${TIMINGS.name.lg.durationMs}ms`,
    "--intro-headline-gap": `${TIMINGS.headlineGapMs}ms`,
    "--intro-arc": `${TIMINGS.arcMs}ms`,
    "--intro-arc-half": `${TIMINGS.arcHalfMs}ms`,
    "--intro-strip": `${TIMINGS.stripMs}ms`,
    "--intro-stats": `${TIMINGS.statsMs}ms`,
    "--intro-step": `${TIMINGS.stepMs}ms`,
    "--intro-tabs": `${TIMINGS.tabsMs}ms`,
    "--intro-duration": `${TIMINGS.durationMs}ms`,
  } as CSSProperties;
}
