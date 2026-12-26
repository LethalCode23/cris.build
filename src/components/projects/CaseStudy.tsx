import type { ProjectsContent } from "@/content/types";
import type { LocalizedProject } from "@/lib/getContent";
import { TextLink } from "@/components/ui/TextLink";
import { PlayBoard } from "./PlayBoard";
import { PlayCard } from "./PlayCard";

type Props = {
  project: LocalizedProject;
  text: ProjectsContent;
  backHref: string;
  /** Aviso para lectores de pantalla en los enlaces que salen de la página. */
  externalLabel: string;
};

const headingClass = "text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance";
const labelClass = "text-[14px] leading-[1.4] text-muted";

/** Caso completo de un proyecto. Se entiende solo, sin pasar por el inicio. */
export function CaseStudy({ project, text, backHref, externalLabel }: Props) {
  const { mainPlay, stack, next } = project;
  const labels = text.caseStudy;

  return (
    <article className="mx-auto grid max-w-[1120px] gap-16 px-6 pt-12 pb-24 sm:pt-20 lg:gap-24">
      <header>
        <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-semibold tracking-[-0.035em]">{project.title}</h1>
        <p className="mt-4 max-w-[45ch]">{project.summary}</p>

        <dl className="mt-10 grid gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <dt className={labelClass}>{labels.role}</dt>
            <dd className="mt-1 max-w-[45ch]">{project.role}</dd>
          </div>
          <div>
            <dt className={labelClass}>{labels.stack}</dt>
            <dd className="mt-1 max-w-[45ch]">{[...stack.backend, ...stack.frontend].join(", ")}</dd>
          </div>
          <div>
            <dt className={labelClass}>{text.code}</dt>
            <dd className="flex flex-wrap gap-x-6">
              {project.repos.map((repo) => (
                <TextLink key={repo.href} href={repo.href} externalLabel={externalLabel}>
                  {repo.label}
                </TextLink>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="main-play">
        <h2 id="main-play" className={headingClass}>
          {mainPlay.title}
        </h2>
        <h3 className={`mt-6 ${labelClass}`}>{labels.problem}</h3>
        <p className="mt-1 max-w-[45ch]">{mainPlay.problem}</p>

        {/* Desde lg, la pizarra y su explicación se ven juntas. */}
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <PlayBoard board={text.board} className="max-w-[760px]" />

          <div className="grid gap-10">
            <div>
              <h3 className={labelClass}>{labels.steps}</h3>
              <ol className="mt-3 grid max-w-[45ch] gap-3">
                {mainPlay.steps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span aria-hidden="true" className="w-4 shrink-0 font-semibold text-muted">
                      {i + 1}
                    </span>
                    <span className="min-w-0">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className={labelClass}>{labels.result}</h3>
              <p className="mt-1 max-w-[45ch] font-semibold">{mainPlay.result}</p>
            </div>

            {mainPlay.proof && (
              <div>
                <h3 className={labelClass}>{labels.proof}</h3>
                <div className="max-w-[45ch]">
                  <TextLink href={mainPlay.proof.href} externalLabel={externalLabel}>
                    {mainPlay.proof.label}
                  </TextLink>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {next && (
        <section aria-labelledby="next">
          <h2 id="next" className={headingClass}>
            {labels.next}
          </h2>
          {next.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[45ch]">
              {paragraph}
            </p>
          ))}
        </section>
      )}

      <section aria-labelledby="other-plays">
        <h2 id="other-plays" className={headingClass}>
          {labels.otherPlays}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.plays.map((play) => (
            <PlayCard key={play.problem} play={play} problemLabel={labels.problem} resultLabel={labels.result} />
          ))}
        </div>
      </section>

      <div>
        <TextLink href={backHref}>{labels.back}</TextLink>
      </div>
    </article>
  );
}
