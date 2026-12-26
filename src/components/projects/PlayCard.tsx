import type { Play } from "@/content/types";

type Props = {
  play: Play;
  problemLabel: string;
  resultLabel: string;
};

/** Una jugada corta. Rojo con equis y verde con círculo, siempre con su palabra (DESIGN.md → Colores, regla 1). */
export function PlayCard({ play, problemLabel, resultLabel }: Props) {
  return (
    <dl className="grid content-start gap-6 rounded-card border border-border bg-surface p-6 sm:p-8">
      <div>
        <dt className="flex items-center gap-2 text-[14px] leading-[1.4] text-muted">
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" strokeWidth="2.5" strokeLinecap="round" className="size-4 stroke-danger">
            <path d="M3 3L13 13M13 3L3 13" />
          </svg>
          {problemLabel}
        </dt>
        <dd className="mt-2 max-w-[45ch]">{play.problem}</dd>
      </div>
      <div>
        <dt className="flex items-center gap-2 text-[14px] leading-[1.4] text-muted">
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" strokeWidth="2.5" className="size-4 stroke-success">
            <circle cx="8" cy="8" r="5.5" />
          </svg>
          {resultLabel}
        </dt>
        <dd className="mt-2 max-w-[45ch]">{play.result}</dd>
      </div>
    </dl>
  );
}
