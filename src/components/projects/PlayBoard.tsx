"use client";

import { useRef } from "react";
import type { PlayBoardContent } from "@/content/types";
import { usePlayBoard } from "@/hooks/usePlayBoard";
import { cn } from "@/lib/utils";

type Props = {
  board: PlayBoardContent;
  /** Ancho y márgenes: los pone quien la usa. `cn` no resuelve choques, así que aquí no hay un `max-w` por defecto. */
  className?: string;
};

/**
 * Pizarra de la jugada principal: dos reservas van a la misma unidad, una entra (círculo) y la otra rebota (equis).
 * Verde y rojo solo en las formas (DESIGN.md → Colores, regla 1). Las letras quedan en 12 px o más a 375 px de ancho.
 */
export function PlayBoard({ board, className }: Props) {
  const boardRef = useRef<SVGSVGElement>(null);
  const timingVars = usePlayBoard(boardRef);

  return (
    <svg
      ref={boardRef}
      data-play-board=""
      style={timingVars}
      role="img"
      aria-label={board.description}
      viewBox="0 0 360 260"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-auto w-full", className)}
    >
      {/* Líneas de cancha */}
      <g className="stroke-border" strokeWidth="1">
        <rect x="0.5" y="0.5" width="359" height="259" rx="19.5" />
        <path d="M180 0.5V259.5" />
        <circle cx="180" cy="130" r="42" />
      </g>

      {/* La unidad */}
      <rect x="236" y="72" width="108" height="96" rx="14" className="fill-background stroke-muted" strokeWidth="1.5" />

      {/* Reserva 1: entra */}
      <circle cx="28" cy="66" r="6" className="fill-foreground" />
      <path
        data-play-stroke="first-line"
        pathLength={100}
        d="M42 66C110 66 160 106 262 106"
        className="stroke-brand"
        strokeWidth="2.5"
      />
      <path
        data-play-stroke="first-head"
        pathLength={100}
        d="M253 99L262 106L253 113"
        className="stroke-brand"
        strokeWidth="2.5"
      />
      <circle
        data-play-stroke="accepted"
        pathLength={100}
        cx="290"
        cy="106"
        r="13"
        transform="rotate(180 290 106)"
        className="stroke-success"
        strokeWidth="4"
      />

      {/* Reserva 2: rebota en la unidad */}
      <circle cx="28" cy="194" r="6" className="fill-foreground" />
      <path
        data-play-stroke="second-line"
        pathLength={100}
        d="M42 194C110 194 160 146 228 146L212 194"
        className="stroke-brand"
        strokeWidth="2.5"
      />
      <path
        data-play-stroke="second-head"
        pathLength={100}
        d="M207 184L212 194L222 189"
        className="stroke-brand"
        strokeWidth="2.5"
      />
      <g className="stroke-danger" strokeWidth="4">
        <path data-play-stroke="rejected-first" pathLength={100} d="M198 206L218 226" />
        <path data-play-stroke="rejected-second" pathLength={100} d="M218 206L198 226" />
      </g>

      <g className="fill-foreground text-[15px] font-semibold">
        <text x="20" y="46">{board.first}</text>
        <text x="20" y="224">{board.second}</text>
        <text x="290" y="150" textAnchor="middle">{board.accepted}</text>
        <text x="230" y="221">{board.rejected}</text>
      </g>
      <text x="290" y="58" textAnchor="middle" className="fill-muted text-[15px]">{board.unit}</text>
    </svg>
  );
}
