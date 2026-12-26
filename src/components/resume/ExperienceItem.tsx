import type { Experience } from "@/content/types";
import { formatMonth } from "@/lib/dates";
import type { Locale } from "@/lib/i18n";

type Props = {
  item: Experience;
  lang: Locale;
  /** "hoy", para el trabajo actual. */
  presentLabel: string;
  stackLabel: string;
};

/** Un trabajo: la fecha a la izquierda desde `sm` y encima del cargo en celular. Los logros reemplazan al resumen. */
export function ExperienceItem({ item, lang, presentLabel, stackLabel }: Props) {
  const points = item.achievements ?? [item.summary];

  return (
    <div className="grid gap-2 py-8 sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:py-10 lg:grid-cols-[12rem_1fr] lg:gap-12">
      <p className="text-[14px] leading-[1.4] text-muted sm:pt-1">
        <time dateTime={item.start} className="whitespace-nowrap">
          {formatMonth(item.start, lang)}
        </time>
        {" – "}
        {item.end ? (
          <time dateTime={item.end} className="whitespace-nowrap">
            {formatMonth(item.end, lang)}
          </time>
        ) : (
          presentLabel
        )}
      </p>

      <div className="min-w-0">
        <h4 className="text-[20px] leading-[1.3] font-semibold tracking-[-0.01em] text-balance">{item.role}</h4>
        <p className="mt-1 text-[16px] leading-[1.4] text-muted">{item.company}</p>

        {points.length > 1 ? (
          <ul className="mt-5 grid gap-2.5">
            {points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden="true" className="mt-[11px] size-[5px] shrink-0 rounded-full bg-muted" />
                <span className="min-w-0 max-w-[45ch]">{point}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 max-w-[45ch]">{points[0]}</p>
        )}

        {item.note && <p className="mt-5 max-w-[45ch] text-[14px] leading-[1.4] text-muted">{item.note}</p>}

        <p className="mt-5 max-w-[45ch] text-[16px] leading-[1.4] text-muted">
          <span className="sr-only">{stackLabel}: </span>
          {item.stack.join(", ")}
        </p>
      </div>
    </div>
  );
}
