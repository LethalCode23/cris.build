import type { WorkItem as WorkEntry } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  item: WorkEntry;
  problemLabel: string;
  solutionLabel: string;
};

const labelClass = "text-[14px] leading-[1.4] text-muted";
const isIsoPeriod = (value: string) => /^\d{4}(-\d{2})?$/.test(value);

/** Un trabajo con código privado: solo la solución en palabras, sin código ni detalles internos. */
export function WorkItem({ item, problemLabel, solutionLabel }: Props) {
  return (
    <div className="grid gap-1 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:py-8 lg:grid-cols-[12rem_1fr] lg:gap-12">
      <div className={cn(labelClass, "sm:pt-1")}>
        {isIsoPeriod(item.period) ? <time dateTime={item.period}>{item.period}</time> : item.period}
      </div>

      <div className="min-w-0">
        <h4 className="text-[20px] leading-[1.3] font-semibold tracking-[-0.01em] text-balance">
          {item.title}
        </h4>
        <p className="mt-1 text-[16px] leading-[1.4] text-muted">{item.company}</p>

        <dl className="mt-4 grid gap-3 sm:gap-2.5">
          <div className="sm:grid sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4">
            <dt className={labelClass}>{problemLabel}</dt>
            <dd className="mt-1 max-w-[45ch] sm:mt-0">{item.problem}</dd>
          </div>
          <div className="sm:grid sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4">
            <dt className={labelClass}>{solutionLabel}</dt>
            <dd className="mt-1 max-w-[45ch] sm:mt-0">{item.solution}</dd>
          </div>
        </dl>

        <div className="mt-4 flex max-w-[54ch] flex-wrap items-baseline gap-x-4 gap-y-1 text-[16px] leading-[1.4]">
          <p className="font-semibold text-foreground">{item.role}</p>
          <p className="text-muted">{item.stack.join(", ")}</p>
        </div>
      </div>
    </div>
  );
}
