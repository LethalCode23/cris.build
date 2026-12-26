import type { ProjectsContent, WorkItem as WorkEntry } from "@/content/types";
import { WorkItem } from "./WorkItem";

type Props = {
  items: WorkEntry[];
  text: ProjectsContent["work"];
};

const INITIAL_VISIBLE_COUNT = 3;

/** Lista de otros trabajos, debajo del proyecto destacado. Muestra los tres primeros y abre el resto con `<details>`. */
export function WorkList({ items, text }: Props) {
  if (items.length === 0) return null;

  const visibleItems = items.slice(0, INITIAL_VISIBLE_COUNT);
  const remainingItems = items.slice(INITIAL_VISIBLE_COUNT);

  return (
    <div className="mt-12 px-3 sm:mt-16 sm:px-0">
      <h3 className="text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
        {text.title}
      </h3>
      <p className="mt-2 max-w-[45ch] text-muted">{text.note}</p>

      <ul className="mt-6 divide-y divide-border border-y border-border">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <WorkItem item={item} problemLabel={text.problem} solutionLabel={text.solution} />
          </li>
        ))}
      </ul>

      {remainingItems.length > 0 && (
        <details className="group mt-5">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-surface px-5 text-[16px] leading-[1.3] font-semibold text-foreground outline-brand transition-colors duration-200 select-none hover:border-brand-soft hover:text-brand-soft motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
            <span>{text.more}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 stroke-current transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </summary>

          <ul className="mt-5 divide-y divide-border border-y border-border">
            {remainingItems.map((item) => (
              <li key={item.id}>
                <WorkItem item={item} problemLabel={text.problem} solutionLabel={text.solution} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
