"use client";

import { useEffect, type CSSProperties, type RefObject } from "react";
import { INTRO_STORAGE_KEY } from "@/lib/heroIntro";

/**
 * Todos los tiempos de la entrada (docs/planes/en-curso/banner-inicio.md → Bloque C).
 * Cuentan desde el evento `playing` del video, no desde la carga de la página.
 */
const TIMINGS = {
  /** Sube la placa con el nombre. */
  nameMs: 2100,
  /** Entra el primer dato. */
  statsMs: 2700,
  /** Separación entre un dato y el siguiente: izquierda y luego derecha. */
  stepMs: 250,
  /** Aparecen las pestañas. */
  tabsMs: 3800,
  /** Duración de cada aparición. */
  durationMs: 600,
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
 * Coordina la entrada del banner. El estado vive en `<html data-intro>` (lo fija el script de
 * `lib/heroIntro.ts` antes del primer pintado) y el CSS de `globals.css` anima según ese estado.
 *
 * @param videoRef el `<video>` del banner, sin `src` en el HTML: solo se descarga si la entrada va a correr.
 * @param src      ruta del video.
 * @returns variables CSS con los tiempos, para la raíz del escenario.
 */
export function useHeroIntro(videoRef: RefObject<HTMLVideoElement | null>, src: string): CSSProperties {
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

    const remember = () => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Sin sessionStorage la entrada se repetirá; no es un error.
      }
    };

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
      clearTimeout(timeout);
      media?.setAttribute("data-video", "played");
      setIntro("playing");
      doneTimer = setTimeout(() => {
        setIntro("done");
        remember();
      }, TIMINGS.tabsMs + TIMINGS.durationMs);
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
    video.src = src;
    video.play().catch(fallback);

    return () => {
      // No se cambia el estado aquí: en desarrollo React monta dos veces y la entrada debe seguir.
      cancelled = true;
      cleanup();
      clearTimeout(doneTimer);
    };
  }, [videoRef, src]);

  return {
    "--intro-name": `${TIMINGS.nameMs}ms`,
    "--intro-stats": `${TIMINGS.statsMs}ms`,
    "--intro-step": `${TIMINGS.stepMs}ms`,
    "--intro-tabs": `${TIMINGS.tabsMs}ms`,
    "--intro-duration": `${TIMINGS.durationMs}ms`,
  } as CSSProperties;
}
