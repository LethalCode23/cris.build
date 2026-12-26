import type { WorkItem as WorkEntry } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  item: WorkEntry;
  problemLabel: string;
  solutionLabel: string;
};

const labelClass = "text-[14px] leading-[1.4] text-muted";
const isIsoPeriod = (value: string) => /^\d{4}(-\d{2})?$/.test(value);

/** Un trabajo hecho en empresa: solo la solución en palabras, sin código ni detalles internos. */
export function WorkItem({ item, problemLabel, solutionLabel }: Props) {
  return (
    <div className="grid gap-2 py-8 sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:py-10 lg:grid-cols-[12rem_1fr] lg:gap-12">
      <div className={cn(labelClass, "sm:pt-1.5")}>
        {isIsoPeriod(item.period) ? <time dateTime={item.period}>{item.period}</time> : item.period}
      </div>

      <div className="min-w-0">
        <h4 className="text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance">
          {item.title}
        </h4>
        <p className="mt-1 text-[16px] leading-[1.4] text-muted">{item.company}</p>

        <dl className="mt-5 grid gap-4 sm:gap-3">
          <div className="sm:grid sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4">
            <dt className={labelClass}>{problemLabel}</dt>
            <dd className="mt-1 max-w-[45ch] sm:mt-0">{item.problem}</dd>
          </div>
          <div className="sm:grid sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4">
            <dt className={labelClass}>{solutionLabel}</dt>
            <dd className="mt-1 max-w-[45ch] sm:mt-0">{item.solution}</dd>
          </div>
        </dl>

        <div className="mt-5 flex max-w-[54ch] flex-wrap items-baseline gap-x-4 gap-y-1 text-[16px] leading-[1.4]">
          <p className="font-semibold text-foreground">{item.role}</p>
          <p className="text-muted">{item.stack.join(", ")}</p>
        </div>
      </div>
    </div>
  );
}
