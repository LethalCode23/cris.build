import type { ProjectsContent } from "@/content/types";
import type { LocalizedProject } from "@/lib/getContent";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { PlayBoard } from "./PlayBoard";

type Props = {
  project: LocalizedProject;
  text: ProjectsContent;
  /** Ruta del caso completo. */
  caseHref: string;
  /** Aviso para lectores de pantalla en los enlaces que salen de la página. */
  externalLabel: string;
};

/** Proyecto destacado: qué es, la jugada principal con su pizarra, el link al caso y el código. */
export function FeaturedProject({ project, text, caseHref, externalLabel }: Props) {
  const { mainPlay, mainStack } = project;

  return (
    <article className="grid gap-10 rounded-panel border border-border bg-surface p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
      <div>
        <h3 className="text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {project.title}
        </h3>
        <p className="mt-3 max-w-[45ch] text-muted">{project.summary}</p>

        <h4 className="mt-8 max-w-[26ch] text-balance text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {mainPlay.title}
        </h4>
        <p className="mt-3 max-w-[45ch]">{mainPlay.problem}</p>
        <p className="mt-2 max-w-[45ch]">{mainPlay.result}</p>

        <p className="mt-8 max-w-[45ch] text-[16px] text-muted">
          {mainStack.join(", ")}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={caseHref}>{text.cta}</Button>
          <span className="text-[16px] font-semibold text-muted">{text.code}</span>
          {project.repos.map((repo) => (
            <TextLink key={repo.href} href={repo.href} externalLabel={externalLabel}>
              {repo.label}
            </TextLink>
          ))}
        </div>
      </div>

      <PlayBoard board={text.board} className="mx-auto max-w-[560px]" />
    </article>
  );
}
