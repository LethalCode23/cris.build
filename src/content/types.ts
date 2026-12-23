import type { Locale } from "@/lib/i18n";

/**
 * Forma del contenido. Lo que en docs/PERFIL.md está como [PENDIENTE] no tiene campo aquí
 * (logros, institución y año de grado, "mi parte" en un proyecto): agregarlo cuando exista el dato.
 */

/** "AAAA-MM". */
export type YearMonth = `${number}-${number}`;

export type LabeledValue = {
  /** Sin etiqueta = el valor va solo (p. ej. "Fútbol y videojuegos"). */
  label?: string;
  value: string;
};

export type HeroPoint = {
  title: string;
  items: LabeledValue[];
};

export type Experience = {
  company: string;
  role: string;
  start: YearMonth;
  /** Sin `end` = trabajo actual. */
  end?: YearMonth;
  summary: string;
  /** Aclaración del periodo, si la hay. */
  note?: string;
  stack: string[];
};

export type Education = {
  title: string;
};

export type SpokenLanguage = {
  name: string;
  level: string;
};

export type SkillGroup = {
  area: string;
  items: string[];
};

export type SiteContent = {
  profile: {
    role: string;
    location: string;
    experience: string;
    specialty: string;
    interests: string;
  };
  headline: string;
  summary: string;
  heroPoints: HeroPoint[];
  experience: Experience[];
  education: Education[];
  languages: SpokenLanguage[];
  skills: SkillGroup[];
};

export type Play = {
  problem: string;
  result: string;
};

export type ProjectText = {
  title: string;
  summary: string;
  plays: Play[];
};

export type Project = {
  slug: string;
  repos: { label: string; href: string }[];
  stack: { frontend: string[]; backend: string[] };
  /** Los dos idiomas son obligatorios: si falta uno, TypeScript no compila. */
  text: Record<Locale, ProjectText>;
};
