// Datos que no cambian con el idioma. Fuente: docs/PERFIL.md → "Publicable".
// Apellido, correo y LinkedIn siguen pendientes allá: no se agregan hasta que estén.

export const PERSON = {
  name: "Cristian",
} as const;

export const SITE = {
  brand: "cris.build",
} as const;

export const LINKS = {
  sweetNestUi: "https://github.com/LethalCode23/SweetNestUI",
  sweetNestApp: "https://github.com/LethalCode23/SweetNestApp",
  sweetNestConcurrencyTest:
    "https://github.com/LethalCode23/SweetNestApp/blob/main/src/test/java/com/dh/demo/ReservasConcurrencyTests.java",
} as const;

/** Video del banner: 1920×1080, 4,08 s, sin audio. El poster es su último fotograma. */
export const HERO_MEDIA = {
  video: "/hero/hero.mp4",
  poster: "/hero/hero-poster.webp",
  width: 1920,
  height: 1080,
} as const;
