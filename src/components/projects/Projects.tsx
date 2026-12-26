import type { ProjectsContent, WorkItem } from "@/content/types";
import type { LocalizedProject } from "@/lib/getContent";
import type { Locale } from "@/lib/i18n";
import { FeaturedProject } from "./FeaturedProject";
import { WorkList } from "./WorkList";

type Props = {
  lang: Locale;
  projects: LocalizedProject[];
  work: WorkItem[];
  text: ProjectsContent;
};

/** Sección de proyectos y trabajos hechos en empresas. */
export function Projects({ lang, projects, work, text }: Props) {
  return (
    <section id="proyectos" aria-labelledby="projects-title" className="scroll-mt-8 px-3 pt-8 pb-24 sm:px-4">
      <div className="mx-auto max-w-[1600px]">
        <h2
          id="projects-title"
          className="px-3 text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-semibold tracking-[-0.035em] sm:px-0"
        >
          {text.title}
        </h2>
        <div className="mt-8 grid gap-6">
          {projects.map((project) => (
            <FeaturedProject
              key={project.slug}
              project={project}
              text={text}
              caseHref={`/${lang}/projects/${project.slug}`}
            />
          ))}
        </div>
        <WorkList items={work} text={text.work} />
      </div>
    </section>
  );
}
