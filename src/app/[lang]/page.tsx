import { notFound } from "next/navigation";
import { Hero } from "@/components/hero/Hero";
import { Contact } from "@/components/layout/Contact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Projects } from "@/components/projects/Projects";
import { Resume } from "@/components/resume/Resume";
import { CONTACT, HERO_MEDIA, PERSON, RESUME_PDF, SITE } from "@/constants/profile";
import { TECH_LOGOS } from "@/constants/techLogos";
import { getContent } from "@/lib/getContent";
import { isLocale } from "@/lib/i18n";

// La página pide el contenido y ordena las secciones (docs/ARQUITECTURA.md).
export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);

  return (
    <>
      <main>
        <Hero
          name={PERSON.name}
          role={content.profile.role}
          headline={content.headline}
          hero={content.hero}
          contactLabel={content.contact.link}
          poster={HERO_MEDIA.poster}
          video={HERO_MEDIA.video}
          tech={TECH_LOGOS}
          header={
            <Header
              lang={lang}
              brand={SITE.brand}
              nav={content.nav}
              cv={{ href: RESUME_PDF[lang], label: content.resumeSection.downloadPdf }}
              floating
            />
          }
        />
        <Projects
          lang={lang}
          projects={content.projects}
          work={content.work}
          text={content.projectsSection}
          externalLabel={content.contact.external}
        />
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
        <Contact contact={CONTACT} text={content.contact} />
      </main>
      <Footer
        name={PERSON.fullName}
        year={SITE.year}
        contact={CONTACT}
        sourceCode={SITE.sourceCode}
        text={content.contact}
      />
    </>
  );
}
