import type { Locale } from "@/lib/i18n";
import type { Theme } from "@/lib/theme";

// Datos que no cambian con el idioma. Fuente: docs/PERFIL.md → "Publicable".
// El correo sigue pendiente allá: no se agrega hasta que esté.

export const PERSON = {
  /** El del banner. */
  name: "Cristian",
  /** Títulos de página, hoja de vida y pie. */
  fullName: "Cristian Díaz",
} as const;

export const SITE = {
  brand: "cris.build",
  year: 2026,
  sourceCode: "https://github.com/LethalCode23/cris.build",
} as const;

/** Sin `email`, el contacto principal es LinkedIn. */
export const CONTACT: { email?: string; linkedin: string; github: string } = {
  linkedin: "https://www.linkedin.com/in/cristian-diaz-92077a194",
  github: "https://github.com/LethalCode23",
};

/** PDF de la hoja de vida por idioma. Los genera `npm run cv`. Sin ruta, el botón de descarga no aparece. */
export const RESUME_PDF: Partial<Record<Locale, string>> = {
  es: "/cv/cristian-diaz-es.pdf",
  en: "/cv/cristian-diaz-en.pdf",
};

export const LINKS = {
  sweetNestUi: "https://github.com/LethalCode23/SweetNestUI",
  sweetNestApp: "https://github.com/LethalCode23/SweetNestApp",
  sweetNestConcurrencyTest:
    "https://github.com/LethalCode23/SweetNestApp/blob/main/src/test/java/com/dh/demo/ReservasConcurrencyTests.java",
} as const;

export type HeroMedia = Record<Theme, { video: string; poster: string }>;

/** Video del banner por modo: 1920×1080, 4,08 s, sin audio. El poster es su último fotograma. */
export const HERO_MEDIA: HeroMedia = {
  dark: { video: "/hero/hero.mp4", poster: "/hero/hero-poster.webp" },
  light: { video: "/hero/hero-light.mp4", poster: "/hero/hero-poster-light.webp" },
};
