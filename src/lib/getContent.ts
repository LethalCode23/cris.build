import { TECH_LOGO_FILES } from "@/constants/techLogos";
import { en } from "@/content/en";
import { es } from "@/content/es";
import { sweetnest } from "@/content/projects/sweetnest";
import type { Project, ProjectText, SiteContent } from "@/content/types";
import { locales, type Locale } from "./i18n";

const site: Record<Locale, SiteContent> = { es, en };
const projects: Project[] = [sweetnest];

/** Logros por trabajo: con más, la hoja de vida deja de leerse rápido. */
const MAX_ACHIEVEMENTS = 3;

export type LocalizedProject = Omit<Project, "text"> & ProjectText;

export type Content = SiteContent & { projects: LocalizedProject[] };

/** Solo las páginas llaman a esta función (regla 2 de docs/ARQUITECTURA.md). */
export function getContent(locale: Locale): Content {
  // Cada proyecto se valida en todos los idiomas, no solo en el que se está pidiendo.
  for (const project of projects) {
    for (const l of locales) {
      if (!project.text[l]) throw new Error(`Contenido inválido: al proyecto "${project.slug}" le falta el idioma "${l}"`);
    }
    validateContent(project, `projects.${project.slug}`);
  }

  const content: Content = {
    ...site[locale],
    projects: projects.map(({ text, ...project }) => ({ ...project, ...text[locale] })),
  };
  validateContent(content, locale);
  for (const { company, achievements = [] } of content.experience) {
    if (achievements.length > MAX_ACHIEVEMENTS) {
      throw new Error(`Contenido inválido: "${company}" tiene ${achievements.length} logros (${locale}) y el máximo es ${MAX_ACHIEVEMENTS}`);
    }
  }
  for (const { id, stack } of content.work) {
    for (const tech of stack) {
      if (!TECH_LOGO_FILES[tech]) {
        throw new Error(`Contenido inválido: al trabajo "${id}" le falta el logo de "${tech}" en TECH_LOGO_FILES`);
      }
    }
  }
  return content;
}

/**
 * Falla si hay textos vacíos, listas vacías o un [PENDIENTE] que se coló.
 * Las páginas se prerenderizan, así que el error rompe el build (regla 7).
 */
export function validateContent(value: unknown, path: string): void {
  const problems: string[] = [];
  walk(value, path, problems);
  if (problems.length > 0) {
    throw new Error(`Contenido inválido:\n- ${problems.join("\n- ")}`);
  }
}

function walk(value: unknown, path: string, problems: string[]): void {
  if (typeof value === "string") {
    if (value.trim() === "") problems.push(`${path}: texto vacío`);
    else if (/pendiente/i.test(value)) problems.push(`${path}: dato pendiente ("${value}")`);
  } else if (Array.isArray(value)) {
    if (value.length === 0) problems.push(`${path}: lista vacía`);
    value.forEach((item, i) => walk(item, `${path}[${i}]`, problems));
  } else if (value !== null && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`, problems);
  } else if (value === undefined || value === null) {
    problems.push(`${path}: falta el dato`);
  }
}
