import type { StatGroup, StatGroupId } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  groups: StatGroup[];
  activeId: StatGroupId;
  /** Nombre accesible del grupo de pestañas. */
  label: string;
  onSelect: (id: StatGroupId) => void;
};

/**
 * Pestañas de texto para elegir el grupo de datos.
 * Tres botones con zona de toque de 44 px y `aria-pressed` en el activo (`brand` con texto oscuro).
 */
export function StatTabs({ groups, activeId, label, onSelect }: Props) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-1 rounded-full border border-border bg-surface p-1 xl:glass">
      {groups.map((group) => {
        const active = group.id === activeId;
        return (
          <button
            key={group.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(group.id)}
            className={cn(
              "min-h-11 cursor-pointer rounded-full px-4 xl:max-[1439px]:px-3 text-[16px] leading-[1.3] font-semibold whitespace-nowrap",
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
