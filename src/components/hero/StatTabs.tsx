import { useRef } from "react";
import type { StatGroup, StatGroupId } from "@/content/types";
import { useSlidingIndicator } from "@/hooks/useSlidingIndicator";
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
 * Tres botones con zona de toque de 44 px y `aria-pressed` en el activo (`brand` con texto oscuro). El fondo se desliza.
 */
export function StatTabs({ groups, activeId, label, onSelect }: Props) {
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const rememberPosition = useSlidingIndicator(indicatorRef, activeId);

  return (
    <div
      role="group"
      aria-label={label}
      className="isolate inline-flex gap-1 rounded-full border border-border bg-surface p-1 xl:glass"
    >
      {groups.map((group) => {
        const active = group.id === activeId;
        return (
          <button
            key={group.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              rememberPosition();
              onSelect(group.id);
            }}
            className={cn(
              "relative min-h-11 cursor-pointer rounded-full px-4 xl:max-[1439px]:px-3 text-[16px] leading-[1.3] font-semibold whitespace-nowrap",
              "transition-colors duration-200",
              active ? "text-background" : "text-muted hover:bg-foreground/10 hover:text-foreground",
            )}
          >
            {active && (
              <span ref={indicatorRef} aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-full rounded-full bg-brand" />
            )}
            {group.name}
          </button>
        );
      })}
    </div>
  );
}
