import type { ProjectsContent, WorkItem as WorkEntry } from "@/content/types";
import { WorkItem } from "./WorkItem";

type Props = {
  items: WorkEntry[];
  text: ProjectsContent["work"];
};

/** Lista de trabajos hechos en empresas, debajo del proyecto destacado. Con la lista vacía no se pinta nada. */
export function WorkList({ items, text }: Props) {
  if (items.length === 0) return null;

  return (
    <div className="mt-16 px-3 sm:px-0 lg:mt-20">
      <h3 className="text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
        {text.title}
      </h3>
      <p className="mt-2 max-w-[45ch] text-muted">{text.note}</p>

      <ul className="mt-8 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item.id}>
            <WorkItem item={item} problemLabel={text.problem} solutionLabel={text.solution} />
          </li>
        ))}
      </ul>
    </div>
  );
}
