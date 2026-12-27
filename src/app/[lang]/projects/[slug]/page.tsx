import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Contact } from "@/components/layout/Contact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { CONTACT, PERSON, RESUME_PDF, SITE } from "@/constants/profile";
import { getContent } from "@/lib/getContent";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";

/** El idioma lo genera el layout; aquí va cada proyecto. */
export function generateStaticParams() {
  return getContent(defaultLocale).projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getContent(lang).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} · ${PERSON.fullName}`,
    description: project.summary,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}/projects/${slug}`])) },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <div className="mx-auto max-w-[1600px] px-3 pt-3 sm:px-4 sm:pt-4">
        <Header
          lang={lang}
          brand={SITE.brand}
          nav={content.nav}
          cv={{ href: RESUME_PDF[lang], label: content.resumeSection.downloadPdf }}
          path={`/projects/${slug}`}
        />
      </div>
      <main>
        <CaseStudy
          project={project}
          text={content.projectsSection}
          backHref={`/${lang}#proyectos`}
          externalLabel={content.contact.external}
        />
        <Contact contact={CONTACT} text={content.contact} narrow />
      </main>
      <Footer
        name={PERSON.fullName}
        year={SITE.year}
        contact={CONTACT}
        sourceCode={SITE.sourceCode}
        text={content.contact}
        theme={content.nav.theme}
        narrow
      />
    </>
  );
}
