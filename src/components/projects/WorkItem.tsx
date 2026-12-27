import {
  Boxes,
  Calculator,
  ClipboardCheck,
  ShieldCheck,
  TicketCheck,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { TECH_LOGO_FILES } from "@/constants/techLogos";
import type { WorkIcon, WorkItem as WorkEntry } from "@/content/types";

type Props = {
  item: WorkEntry;
  problemLabel: string;
  solutionLabel: string;
  stackLabel: string;
};

const icons: Record<WorkIcon, LucideIcon> = {
  offline: WifiOff,
  costing: Calculator,
  warehouse: Boxes,
  inventory: ClipboardCheck,
  security: ShieldCheck,
  tickets: TicketCheck,
};

const labelClass = "text-[14px] leading-[1.4] text-muted";
const isIsoPeriod = (value: string) => /^\d{4}(-\d{2})?$/.test(value);

/** Tarjeta de un trabajo con código privado: icono del caso, problema, solución, rol y logos reales del stack. */
export function WorkItem({ item, problemLabel, solutionLabel, stackLabel }: Props) {
  const Icon = icons[item.icon];

  return (
    <article
      data-work-card=""
      className="group flex w-full flex-col rounded-card border border-border bg-surface p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-2xl bg-foreground/8 text-brand-soft ring-1 ring-glass-border/40 ring-inset transition-colors duration-200 group-hover:bg-brand group-hover:text-background group-hover:ring-transparent motion-reduce:transition-none"
        >
          <Icon strokeWidth={1.8} className="size-5.5" />
        </span>

        <span className="rounded-full border border-border bg-background/50 px-3 py-1 text-[14px] leading-[1.3] text-muted">
          {isIsoPeriod(item.period) ? <time dateTime={item.period}>{item.period}</time> : item.period}
        </span>
      </div>

      <h4 className="mt-5 text-[20px] leading-[1.3] font-semibold tracking-[-0.01em] text-balance">
        {item.title}
      </h4>
      <p className="mt-1 text-[16px] leading-[1.4] text-muted">{item.company}</p>

      <dl className="mt-5 grid gap-4">
        <div>
          <dt className={labelClass}>{problemLabel}</dt>
          <dd className="mt-1 max-w-[45ch] text-[16px] leading-[1.55]">{item.problem}</dd>
        </div>
        <div>
          <dt className={labelClass}>{solutionLabel}</dt>
          <dd className="mt-1 max-w-[45ch] text-[16px] leading-[1.55]">{item.solution}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-6">
        <div className="border-t border-border/80 pt-4">
          <p className="max-w-[45ch] text-[15px] leading-[1.4] font-semibold text-foreground">
            {item.role}
          </p>

          <ul aria-label={stackLabel} className="mt-3.5 flex flex-wrap gap-2">
            {item.stack.map((tech) => {
              const logoFile = TECH_LOGO_FILES[tech];
              return (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/55 px-3 py-1.5 text-[14px] leading-[1.3] text-muted transition-colors duration-200 group-hover:text-foreground motion-reduce:transition-none"
                >
                  {logoFile && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        data-logo-light={logoFile.logoDark ? "" : undefined}
                        src={logoFile.logo}
                        alt=""
                        width={18}
                        height={18}
                        loading="lazy"
                        decoding="async"
                        className="size-4.5 shrink-0 object-contain drop-shadow-logo"
                      />
                      {logoFile.logoDark && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          data-logo-dark=""
                          src={logoFile.logoDark}
                          alt=""
                          width={18}
                          height={18}
                          loading="lazy"
                          decoding="async"
                          className="size-4.5 shrink-0 object-contain drop-shadow-logo"
                        />
                      )}
                    </>
                  )}
                  <span>{tech}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </article>
  );
}
