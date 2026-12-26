import type { ProjectsContent } from "@/content/types";
import type { LocalizedProject } from "@/lib/getContent";
import { PlayBoard } from "./PlayBoard";

type Props = {
  project: LocalizedProject;
  text: ProjectsContent;
};

/** Proyecto destacado: qué es, la jugada principal con su pizarra y el código. */
export function FeaturedProject({ project, text }: Props) {
  const { mainPlay, stack } = project;

  return (
    <article className="grid gap-10 rounded-panel border border-border bg-surface p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
      <div>
        <h3 className="text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {project.title}
        </h3>
        <p className="mt-3 max-w-[65ch] text-muted">{project.summary}</p>

        <h4 className="mt-8 max-w-[26ch] text-balance text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {mainPlay.title}
        </h4>
        <p className="mt-3 max-w-[65ch]">{mainPlay.problem}</p>
        <p className="mt-2 max-w-[65ch]">{mainPlay.result}</p>

        <p className="mt-8 max-w-[65ch] text-[16px] text-muted">
          {[...stack.backend, ...stack.frontend].join(", ")}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-[16px] font-semibold">
          <span className="text-muted">{text.code}</span>
          {project.repos.map((repo) => (
            <a
              key={repo.href}
              href={repo.href}
              className="inline-flex min-h-11 items-center rounded-sm text-brand-soft underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-foreground"
            >
              {repo.label}
            </a>
          ))}
        </div>
      </div>

      <PlayBoard board={text.board} />
    </article>
  );
}
