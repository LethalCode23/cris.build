import { notFound } from "next/navigation";
import { Hero } from "@/components/hero/Hero";
import { Header } from "@/components/layout/Header";
import { Projects } from "@/components/projects/Projects";
import { Resume } from "@/components/resume/Resume";
import { HERO_MEDIA, PERSON, RESUME_PDF, SITE } from "@/constants/profile";
import { getContent } from "@/lib/getContent";
import { isLocale } from "@/lib/i18n";

// La página pide el contenido y ordena las secciones (docs/ARQUITECTURA.md).
export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);

  return (
    <main>
      <Hero
        name={PERSON.name}
        headline={content.headline}
        hero={content.hero}
        poster={HERO_MEDIA.poster}
        video={HERO_MEDIA.video}
        header={<Header lang={lang} brand={SITE.brand} nav={content.nav} floating />}
      />
      <Projects lang={lang} projects={content.projects} work={content.work} text={content.projectsSection} />
      <Resume
        lang={lang}
        name={PERSON.fullName}
        summary={content.summary}
        experience={content.experience}
        skills={content.skills}
        education={content.education}
        languages={content.languages}
        pdf={RESUME_PDF[lang]}
        text={content.resumeSection}
      />
    </main>
  );
}
