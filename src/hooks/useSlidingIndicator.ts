"use client";

import { useCallback, useLayoutEffect, useRef, type RefObject } from "react";

const DURATION_MS = 250;

/**
 * Desliza el fondo de la pestaña activa desde la anterior. El indicador vive dentro de la pestaña activa, así que sin JS
 * o con movimiento reducido ya está en su lugar.
 *
 * @param indicatorRef el fondo, `absolute` dentro de la pestaña activa.
 * @param activeId     pestaña activa: al cambiar, corre la animación.
 * @returns función para llamar justo antes del cambio: guarda de dónde sale.
 */
export function useSlidingIndicator(indicatorRef: RefObject<HTMLElement | null>, activeId: string): () => void {
  const fromRef = useRef<DOMRect | null>(null);

  useLayoutEffect(() => {
    const from = fromRef.current;
    const indicator = indicatorRef.current;
    fromRef.current = null;
    if (!from || !indicator || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const to = indicator.getBoundingClientRect();
    indicator.animate(
      [
        { left: `${from.left - to.left}px`, width: `${from.width}px` },
        { left: "0px", width: `${to.width}px` },
      ],
      { duration: DURATION_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [activeId, indicatorRef]);

  return useCallback(() => {
    fromRef.current = indicatorRef.current?.getBoundingClientRect() ?? null;
  }, [indicatorRef]);
}
