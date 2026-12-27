import type { ProjectsContent, WorkItem as WorkEntry } from "@/content/types";
import { WorkItem } from "./WorkItem";

type Props = {
  items: WorkEntry[];
  text: ProjectsContent["work"];
  stackLabel: string;
};

/** Grilla de tarjetas de otros trabajos con código privado, debajo del proyecto destacado. */
export function WorkList({ items, text, stackLabel }: Props) {
  if (items.length === 0) return null;

  return (
    <div className="mt-14 px-3 sm:mt-16 sm:px-0">
      <h3 className="text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
        {text.title}
      </h3>
      <p className="mt-2 max-w-[45ch] text-muted">{text.note}</p>

      <ul className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} className="flex">
            <WorkItem
              item={item}
              problemLabel={text.problem}
              solutionLabel={text.solution}
              stackLabel={stackLabel}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
