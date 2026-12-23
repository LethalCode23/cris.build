import type { Stat } from "@/content/types";

/**
 * Un dato. En celular va sobre el fondo liso (`surface`); desde `lg` flota sobre el video y pasa a `glass`
 * (DESIGN.md → Vidrio). Sobre vidrio solo `foreground` y `muted`.
 */
export function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="rounded-card border border-border bg-surface px-4 py-3 lg:glass lg:px-5 lg:py-4">
      <dt className="text-[14px] leading-[1.4] text-muted">{stat.label}</dt>
      <dd className="mt-1 text-[17px] leading-[1.3] font-semibold text-foreground">
        {stat.href ? (
          <a
            href={stat.href}
            className="rounded-sm underline decoration-glass-border decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-foreground"
          >
            {stat.value}
          </a>
        ) : (
          stat.value
        )}
      </dd>
    </div>
  );
}
