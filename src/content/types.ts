import type { Locale } from "@/lib/i18n";

/**
 * Forma del contenido. Un campo opcional sin dato se omite: `getContent` rechaza los vacíos,
 * los `undefined` y lo que en docs/PERFIL.md está como [PENDIENTE].
 */

/** "AAAA-MM". */
export type YearMonth = `${number}-${number}`;

/** Icono de un dato. El dibujo de cada uno está en `components/hero/StatCard.tsx`. */
export type StatIcon = "location" | "company" | "experience" | "code" | "data" | "play" | "sport" | "games";

/** Un dato del banner. Con `href`, el valor es un link. */
export type Stat = {
  icon: StatIcon;
  label: string;
  value: string;
  href?: string;
};

export type StatGroupId = "profile" | "game" | "off-pitch";

export type StatGroup = {
  id: StatGroupId;
  /** Texto de la pestaña: "Perfil". */
  name: string;
  /** Máximo tres: así las pestañas no cambian de lugar. */
  stats: Stat[];
};

export type HeroContent = {
  groups: StatGroup[];
  /** Nombre accesible del grupo de pestañas. */
  tabsLabel: string;
  cta: string;
  /** Nombre accesible de la cinta de tecnologías. */
  techLabel: string;
  /** Nombre accesible del botón que detiene el carrusel, y del que lo reanuda. */
  techPause: string;
  techPlay: string;
};

export type NavContent = {
  /** Nombre accesible del menú. */
  label: string;
  /** Nombre accesible de la marca. */
  home: string;
  start: string;
  projects: string;
  resume: string;
  contact: string;
  /** Nombre accesible del cambio de idioma: "Ver en inglés". */
  switchLanguage: string;
  /** Nombre accesible del botón de modo, según el modo al que lleva. */
  theme: { toLight: string; toDark: string };
};

/** Textos fijos de la sección de proyectos y de la página de un caso. */
export type ProjectsContent = {
  title: string;
  /** Botón que abre el caso. */
  cta: string;
  code: string;
  board: PlayBoardContent;
    /** Los otros trabajos, debajo de los proyectos. */
  work: {
    title: string;
    /** Aclara que el código es privado. */
    note: string;
    problem: string;
    solution: string;
  };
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

/** Icono representativo de cada tarjeta en "Más trabajos". El dibujo está en `components/projects/WorkItem.tsx`. */
export type WorkIcon = "offline" | "costing" | "warehouse" | "inventory" | "security" | "tickets";

/**
 * Un trabajo hecho en una empresa, o un proyecto personal con código privado.
 * Solo la solución en palabras: nunca código, nombres internos, clientes ni cifras.
 * Entra a la lista cuando tenga todos los campos.
 */
export type WorkItem = {
  id: string;
  icon: WorkIcon;
  title: string;
  /** La empresa, o de quién es el proyecto: "Proyecto personal, en equipo". */
  company: string;
  period: string;
  problem: string;
  solution: string;
  /** Mi parte. */
  role: string;
  /** Máximo cuatro. */
  stack: string[];
};

/** Textos fijos de la hoja de vida. */
export type ResumeContent = {
  title: string;
  downloadPdf: string;
  /** Fin de un trabajo actual: "hoy". */
  present: string;
  experience: string;
  stack: string;
  skills: string;
  education: string;
  languages: string;
};

/** Textos fijos del contacto y el pie. Los datos están en `constants/profile.ts`. */
export type ContactContent = {
  title: string;
  /** Enlace del banner al contacto. */
  link: string;
  /** Botón que abre el correo. */
  emailCta: string;
  linkedin: string;
  github: string;
  sourceCode: string;
  /** Aviso para lectores de pantalla en los enlaces que salen de la página. */
  external: string;
};

export type Experience = {
  company: string;
  role: string;
  start: YearMonth;
  /** Sin `end` = trabajo actual. */
  end?: YearMonth;
  summary: string;
  /** De uno a tres. Si existen, se muestran en lugar de `summary`. */
  achievements?: string[];
  /** Aclaración del periodo, si la hay. */
  note?: string;
  /** Máximo cinco. La lista completa va en el PDF. */
  stack: string[];
};

export type Education = {
  title: string;
  institution?: string;
  period?: string;
  /** Una frase, por ejemplo del proyecto de grado. */
  note?: string;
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
  resumeSection: ResumeContent;
  contact: ContactContent;
  /** El más reciente, primero. */
  work: WorkItem[];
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
