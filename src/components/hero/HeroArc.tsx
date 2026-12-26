import { cn } from "@/lib/utils";

const dotClass = "absolute bottom-0 size-2.5 translate-y-1/2 rounded-full bg-foreground";
const strokeClass = "size-full overflow-visible fill-none stroke-foreground/50";

/**
 * El pase: sale del nombre, pasa por detrás de la cabeza y llega a los datos.
 * Son dos trazos, uno a cada lado, para que nunca crucen la cara. Los cortes (0.098 y 0.174 del alto del panel) son los
 * bordes de la cabeza en el video, que no está centrada. El final baja hasta 455 px del borde inferior: justo encima del
 * nombre y de las pestañas. Solo desde `xl` y con alto suficiente para que haya curva.
 */
export function HeroArc() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden [--arc-h:calc(0.795*var(--hero-h)-455px)] xl:[@media(min-height:690px)]:block"
    >
      <div
        data-hero-arc="left"
        className="absolute top-[20.5%] right-[calc(50%+0.098*var(--hero-h))] left-14 h-(--arc-h)"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={strokeClass}>
          <path d="M0 100C16 46 54 4 100 0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={cn(dotClass, "left-0 -translate-x-1/2")} />
      </div>
      <div
        data-hero-arc="right"
        className="absolute top-[20.5%] right-14 left-[calc(50%+0.174*var(--hero-h))] h-(--arc-h)"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={strokeClass}>
          <path d="M0 0C46 4 84 46 100 100" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={cn(dotClass, "right-0 translate-x-1/2")} />
      </div>
    </div>
  );
}
