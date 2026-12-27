import { cn } from "@/lib/utils";

const LEFT_PATH = "M0 100C16 46 54 4 100 0";
const RIGHT_PATH = "M0 0C46 4 84 46 100 100";

const dotClass = "absolute bottom-0 size-2.5 translate-y-1/2 rounded-full bg-hero-line";

function Curve({ d, className }: { d: string; className: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={cn("size-full overflow-visible fill-none", className)}>
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** La luz del pase: el mismo trazo, más claro, visto a través de una franja que lo recorre (`globals.css`). */
function PassLight({ d, side }: { d: string; side: "left" | "right" }) {
  return (
    <div data-hero-pass={side} className="absolute -inset-x-1 -inset-y-3 px-1 py-3">
      <Curve d={d} className="stroke-hero-line stroke-4 light:stroke-brand" />
    </div>
  );
}

type Props = {
  /** Cuántos pases van. Con cada cambio de pestaña sube y la luz recorre el arco una vez. */
  pass: number;
};

/**
 * El pase: sale del nombre, pasa por detrás de la cabeza y llega a los datos.
 * Son dos trazos, uno a cada lado, para que nunca crucen la cara. Los cortes (0.098 y 0.174 del alto del panel) son los
 * bordes de la cabeza en el video, que no está centrada. El final baja hasta 455 px del borde inferior: justo encima del
 * nombre y de las pestañas. Solo desde `xl` y con alto suficiente para que haya curva.
 */
export function HeroArc({ pass }: Props) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden [--arc-h:calc(0.795*var(--hero-h)-455px)] xl:[@media(min-height:690px)]:block"
    >
      <div
        data-hero-arc="left"
        className="absolute top-[20.5%] right-[calc(50%+0.098*var(--hero-h))] left-14 h-(--arc-h)"
      >
        <Curve d={LEFT_PATH} className="stroke-hero-line/50 stroke-2 light:stroke-hero-line" />
        {pass > 0 && <PassLight key={pass} d={LEFT_PATH} side="left" />}
        <span className={cn(dotClass, "left-0 -translate-x-1/2")} />
      </div>
      <div
        data-hero-arc="right"
        className="absolute top-[20.5%] right-14 left-[calc(50%+0.174*var(--hero-h))] h-(--arc-h)"
      >
        <Curve d={RIGHT_PATH} className="stroke-hero-line/50 stroke-2 light:stroke-hero-line" />
        {pass > 0 && <PassLight key={pass} d={RIGHT_PATH} side="right" />}
        <span className={cn(dotClass, "right-0 translate-x-1/2")} />
      </div>
    </div>
  );
}
