import type { StatGroup, StatGroupId } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  groups: StatGroup[];
  activeId: StatGroupId;
  /** Nombre accesible del grupo de pestañas. */
  label: string;
};

/**
 * Pestañas de texto para elegir el grupo de datos. Bloque A: se ven, pero todavía no cambian nada.
 * El comportamiento (estado, animación, aria-live) llega en el bloque B con `HeroStage`.
 */
export function StatTabs({ groups, activeId, label }: Props) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-1 rounded-full border border-border bg-surface p-1">
      {groups.map((group) => {
        const active = group.id === activeId;
        return (
          <button
            key={group.id}
            type="button"
            aria-pressed={active}
            className={cn(
              "min-h-11 rounded-full px-3.5 text-[16px] leading-[1.3] font-semibold whitespace-nowrap sm:px-5",
              "transition-colors duration-200",
              active ? "bg-brand text-background" : "text-muted hover:text-foreground",
            )}
          >
            {group.name}
          </button>
        );
      })}
    </div>
  );
}
