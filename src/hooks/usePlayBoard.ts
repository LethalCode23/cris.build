"use client";

import { useLayoutEffect, useRef, type CSSProperties, type RefObject } from "react";

/**
 * Todos los tiempos de la pizarra (docs/planes/completados/proyectos.md → Bloque D).
 * Cuentan desde que la pizarra entra en pantalla; duración total: 1560 ms (≤ 2 s).
 */
const TIMINGS = {
  /** Reserva 1: sale al instante, entra a la unidad y cierra con el círculo verde. */
  firstLineDelayMs: 0,
  firstLineDurationMs: 560,
  firstHeadDelayMs: 480,
  firstHeadDurationMs: 160,
  acceptedDelayMs: 600,
  acceptedDurationMs: 360,

  /** Reserva 2: sale casi a la par, frena frente al bloqueo y rebota hacia la equis roja. */
  secondLineDelayMs: 80,
  secondLineDurationMs: 1080,
  secondHeadDelayMs: 1080,
  secondHeadDurationMs: 160,
  rejectedFirstDelayMs: 1240,
  rejectedSecondDelayMs: 1380,
  rejectedDurationMs: 180,
} as const;

const TOTAL_DURATION_MS = TIMINGS.rejectedSecondDelayMs + TIMINGS.rejectedDurationMs;
const VISIBILITY_THRESHOLD = 0.3;

/**
 * Activa el dibujo de la pizarra una sola vez cuando entra en pantalla.
 * Sin JS o con `prefers-reduced-motion`, el SVG queda dibujado desde el primer momento.
 */
export function usePlayBoard(boardRef: RefObject<SVGSVGElement | null>): CSSProperties {
  const playedRef = useRef(false);

  // Antes de pintar: al navegar dentro del sitio, la pizarra no debe verse dibujada y borrarse después.
  useLayoutEffect(() => {
    const svg = boardRef.current;
    if (!svg || playedRef.current) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      playedRef.current = true;
      svg.setAttribute("data-play-state", "done");
      return;
    }

    svg.setAttribute("data-play-state", "waiting");
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        playedRef.current = true;
        observer.disconnect();
        svg.setAttribute("data-play-state", "playing");
        doneTimer = setTimeout(() => {
          svg.setAttribute("data-play-state", "done");
        }, TOTAL_DURATION_MS);
      },
      { threshold: VISIBILITY_THRESHOLD },
    );

    observer.observe(svg);

    return () => {
      observer.disconnect();
      clearTimeout(doneTimer);
      // Next conserva la página al salir: si quedara en "playing", el dibujo se repetiría al volver.
      if (playedRef.current) svg.setAttribute("data-play-state", "done");
    };
  }, [boardRef]);

  return {
    "--play-first-line-delay": `${TIMINGS.firstLineDelayMs}ms`,
    "--play-first-line-duration": `${TIMINGS.firstLineDurationMs}ms`,
    "--play-first-head-delay": `${TIMINGS.firstHeadDelayMs}ms`,
    "--play-first-head-duration": `${TIMINGS.firstHeadDurationMs}ms`,
    "--play-accepted-delay": `${TIMINGS.acceptedDelayMs}ms`,
    "--play-accepted-duration": `${TIMINGS.acceptedDurationMs}ms`,
    "--play-second-line-delay": `${TIMINGS.secondLineDelayMs}ms`,
    "--play-second-line-duration": `${TIMINGS.secondLineDurationMs}ms`,
    "--play-second-head-delay": `${TIMINGS.secondHeadDelayMs}ms`,
    "--play-second-head-duration": `${TIMINGS.secondHeadDurationMs}ms`,
    "--play-rejected-first-delay": `${TIMINGS.rejectedFirstDelayMs}ms`,
    "--play-rejected-second-delay": `${TIMINGS.rejectedSecondDelayMs}ms`,
    "--play-rejected-duration": `${TIMINGS.rejectedDurationMs}ms`,
  } as CSSProperties;
}
