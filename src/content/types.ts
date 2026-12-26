import type { Locale } from "@/lib/i18n";

/**
 * Forma del contenido. Lo que en docs/PERFIL.md está como [PENDIENTE] no tiene campo aquí
 * (logros, institución y año de grado): agregarlo cuando exista el dato.
 */

/** "AAAA-MM". */
export type YearMonth = `${number}-${number}`;

/** Un dato del banner. Con `href`, el valor es un link. */
export type Stat = {
  label: string;
  value: string;
  href?: string;
};

export type StatGroupId = "profile" | "game" | "off-pitch";

export type StatGroup = {
  id: StatGroupId;
  /** Texto de la pestaña: "Perfil". */
  name: string;
  left: Stat[];
  right: Stat[];
};

export type HeroContent = {
  groups: StatGroup[];
  /** Nombre accesible del grupo de pestañas. */
  tabsLabel: string;
  cta: string;
};

export type NavContent = {
  /** Nombre accesible del menú. */
  label: string;
  home: string;
  projects: string;
  resume: string;
  /** Nombre accesible del cambio de idioma: "Ver en inglés". */
  switchLanguage: string;
};

/** Textos fijos de la sección de proyectos y de la página de un caso. */
export type ProjectsContent = {
  title: string;
  /** Botón que abre el caso. */
  cta: string;
  code: string;
  board: PlayBoardContent;
  caseStudy: {
    role: string;
    stack: string;
    problem: string;
    steps: string;
    result: string;
    proof: string;
    next: string;
    otherPlays: string;
    back: string;
  };
};

/** Pizarra: dos reservas llegan a la misma unidad, una entra y la otra rebota. */
export type PlayBoardContent = {
  /** Descripción para lectores de pantalla. */
  description: string;
  first: string;
  second: string;
  unit: string;
  accepted: string;
  rejected: string;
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
  nav: NavContent;
  hero: HeroContent;
  projectsSection: ProjectsContent;
  experience: Experience[];
  education: Education[];
  languages: SpokenLanguage[];
  skills: SkillGroup[];
};

export type Play = {
  problem: string;
  result: string;
};

export type MainPlay = {
  title: string;
  problem: string;
  /** Los movimientos, en orden. */
  steps: string[];
  result: string;
  proof?: { label: string; href: string };
};

export type ProjectText = {
  title: string;
  summary: string;
  /** Mi parte en el proyecto. */
  role: string;
  mainPlay: MainPlay;
  /** Las otras jugadas, cortas. */
  plays: Play[];
  /** Qué haría distinto hoy. */
  next?: string[];
};

export type Project = {
  slug: string;
  repos: { label: string; href: string }[];
  stack: { frontend: string[]; backend: string[] };
  /** Las que se ven en la tarjeta del inicio. La lista completa va en el caso. */
  mainStack: string[];
  /** Los dos idiomas son obligatorios: si falta uno, TypeScript no compila. */
  text: Record<Locale, ProjectText>;
};
