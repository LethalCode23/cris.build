import type { ProjectsContent, WorkItem } from "@/content/types";
import type { LocalizedProject } from "@/lib/getContent";
import type { Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { FeaturedProject } from "./FeaturedProject";
import { WorkList } from "./WorkList";

type Props = {
  lang: Locale;
  projects: LocalizedProject[];
  work: WorkItem[];
  text: ProjectsContent;
  /** Aviso para lectores de pantalla en los enlaces que salen de la página. */
  externalLabel: string;
};

/** Sección de proyectos y trabajos hechos en empresas. */
export function Projects({ lang, projects, work, text, externalLabel }: Props) {
  return (
    <Section id="proyectos" title={text.title}>
      <div className="mt-8 grid gap-6">
        {projects.map((project) => (
          <FeaturedProject
            key={project.slug}
            project={project}
            text={text}
            externalLabel={externalLabel}
            caseHref={`/${lang}/projects/${project.slug}`}
          />
        ))}
      </div>
      <WorkList items={work} text={text.work} stackLabel={text.caseStudy.stack} />
    </Section>
  );
}
