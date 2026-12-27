"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { TechLogo } from "@/components/ui/TechLogo";
import type { StripTech } from "@/constants/techLogos";
import { cn } from "@/lib/utils";

type Props = {
  items: StripTech[];
  /** Nombre accesible de la lista. */
  label: string;
  pauseLabel: string;
  playLabel: string;
};

/**
 * Carrusel de tecnologías. La lista va dos veces y se corre una copia completa por vuelta, así no se nota el salto.
 * El movimiento está en `globals.css`: para con el mouse encima, con el foco en el botón o con la pausa.
 * Sin JS o con movimiento reducido queda una sola lista, quieta, que se desliza a mano y sin botón.
 */
export function TechStrip({ items, label, pauseLabel, playLabel }: Props) {
  const [paused, setPaused] = useState(false);
  // La persona oprimió "Reanudar": se mueve aunque el foco siga en el botón.
  const [resumed, setResumed] = useState(false);

  const toggle = () => {
    setResumed(paused);
    setPaused(!paused);
  };

  const Icon = paused ? Play : Pause;

  return (
    <div
      data-tech-strip={paused ? "paused" : resumed ? "resumed" : "auto"}
      className="relative flex flex-col items-center gap-1 xl:block"
    >
      <div
        data-tech-viewport=""
        className="w-full overflow-x-auto mask-x-from-88% mask-x-to-100% [scrollbar-width:none]"
      >
        <div data-tech-track="" className="flex w-max">
          {[false, true].map((isCopy) => (
            <ul
              key={String(isCopy)}
              aria-label={isCopy ? undefined : label}
              aria-hidden={isCopy || undefined}
              data-tech-copy={isCopy ? "" : undefined}
              className="flex shrink-0 items-center py-3"
            >
              {items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-3 px-5 text-[17px] font-semibold whitespace-nowrap transition-[opacity,translate] duration-200 motion-safe:hover:-translate-y-0.5"
                >
                  <TechLogo file={item} size={36} className="size-9" />
                  {item.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <button
        type="button"
        data-tech-toggle=""
        aria-label={paused ? playLabel : pauseLabel}
        onClick={toggle}
        onBlur={() => setResumed(false)}
        className={cn(
          "size-11 cursor-pointer place-items-center rounded-full text-muted transition-[color,background-color,scale] duration-200",
          "hover:bg-surface hover:text-foreground motion-safe:active:scale-95",
          "xl:absolute xl:top-1/2 xl:left-full xl:ml-1 xl:-translate-y-1/2",
        )}
      >
        <Icon aria-hidden="true" strokeWidth={1.8} className="size-5 fill-current" />
      </button>
    </div>
  );
}
