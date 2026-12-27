import { ArrowDown, Briefcase, Clock, Code, Database, Gamepad2, Goal, MapPin, Trophy, type LucideIcon } from "lucide-react";
import type { PointerEvent } from "react";
import type { Stat, StatIcon } from "@/content/types";

const icons: Record<StatIcon, LucideIcon> = {
  location: MapPin,
  company: Briefcase,
  experience: Clock,
  code: Code,
  data: Database,
  play: Trophy,
  sport: Goal,
  games: Gamepad2,
};

function updateGlowPosition(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--glow-x", `${(event.clientX - rect.left).toFixed(1)}px`);
  event.currentTarget.style.setProperty("--glow-y", `${(event.clientY - rect.top).toFixed(1)}px`);
}

/**
 * Un dato. En celular va sobre el fondo liso (`surface`); desde `xl` flota sobre el video y pasa a `glass`
 * (DESIGN.md → Vidrio). Sobre vidrio solo `foreground` y `muted`.
 */
export function StatCard({ stat }: { stat: Stat }) {
  const Icon = icons[stat.icon];

  return (
    <div
      data-stat-card=""
      onPointerEnter={updateGlowPosition}
      onPointerMove={updateGlowPosition}
      className="group flex items-center gap-3 rounded-card [--chip:var(--color-chip-1)] nth-2:[--chip:var(--color-chip-2)] nth-3:[--chip:var(--color-chip-3)] border border-border bg-surface px-4 py-3 xl:glass"
    >
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--chip) text-on-chip transition-colors duration-200 group-hover:bg-fill group-hover:text-on-fill group-has-[a:focus-visible]:bg-fill group-has-[a:focus-visible]:text-on-fill"
      >
        <Icon strokeWidth={1.8} className="size-5.5" />
      </span>
      <div className="min-w-0">
        <dt className="text-[14px] leading-[1.4] text-muted">{stat.label}</dt>
        <dd className="text-[17px] leading-[1.3] font-semibold text-foreground">
          {stat.href ? (
            <a
              href={stat.href}
              className="rounded-sm underline decoration-glass-border decoration-1 underline-offset-4 transition-colors duration-200 after:absolute after:inset-0 after:rounded-card hover:decoration-foreground focus-visible:decoration-foreground focus-visible:outline-none"
            >
              {stat.value}
            </a>
          ) : (
            stat.value
          )}
        </dd>
      </div>
      {stat.href && (
        <ArrowDown
          aria-hidden="true"
          strokeWidth={1.8}
          className="ml-auto size-5 shrink-0 text-muted transition-[color,translate] duration-200 group-hover:text-foreground group-has-[a:focus-visible]:text-foreground motion-safe:group-hover:translate-y-0.5 motion-safe:group-has-[a:focus-visible]:translate-y-0.5"
        />
      )}
    </div>
  );
}
