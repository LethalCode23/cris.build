import type { Education, Experience, ResumeContent, SkillGroup, SpokenLanguage } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ExperienceItem } from "./ExperienceItem";
import { SkillList } from "./SkillList";

type Props = {
  lang: Locale;
  name: string;
  summary: string;
  experience: Experience[];
  skills: SkillGroup[];
  education: Education[];
  languages: SpokenLanguage[];
  /** Ruta del PDF de este idioma. Sin ella no hay botón. */
  pdf?: string;
  text: ResumeContent;
};

const headingClass = "text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]";

/** Hoja de vida. Sin animación: es la parte que se lee rápido. */
export function Resume({ lang, name, summary, experience, skills, education, languages, pdf, text }: Props) {
  return (
    <Section
      id="hoja-de-vida"
      title={text.title}
      action={
        pdf && (
          <Button href={pdf} download>
            {text.downloadPdf}
          </Button>
        )
      }
    >
      <div className="px-3 sm:px-0">
        <p className="mt-8 text-[20px] leading-[1.3] font-semibold tracking-[-0.01em]">{name}</p>
        <p className="mt-2 max-w-[45ch]">{summary}</p>

        <h3 className={`mt-16 ${headingClass}`}>{text.experience}</h3>
        <ol className="mt-8 divide-y divide-border border-y border-border">
          {experience.map((item) => (
            <li key={item.start}>
              <ExperienceItem item={item} lang={lang} presentLabel={text.present} stackLabel={text.stack} />
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div>
            <h3 className={headingClass}>{text.skills}</h3>
            <SkillList skills={skills} />
          </div>

          <div className="grid content-start gap-16">
            <div>
              <h3 className={headingClass}>{text.education}</h3>
              <ul className="mt-6 grid gap-5">
                {education.map((item) => (
                  <li key={item.title} className="max-w-[45ch]">
                    <p className="leading-[1.4] font-semibold">{item.title}</p>
                    {(item.institution || item.period) && (
                      <p className="mt-1 text-[16px] leading-[1.4] text-muted">
                        {[item.institution, item.period].filter(Boolean).join(", ")}
                      </p>
                    )}
                    {item.note && <p className="mt-1 text-[16px] leading-[1.4] text-muted">{item.note}</p>}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={headingClass}>{text.languages}</h3>
              <dl className="mt-6 grid gap-3">
                {languages.map((language) => (
                  <div key={language.name} className="flex flex-wrap gap-x-3">
                    <dt className="font-semibold">{language.name}</dt>
                    <dd className="text-muted">{language.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
