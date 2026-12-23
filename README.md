# cris.build.ui

Portafolio personal: perfil, experiencia, proyectos y hoja de vida.
Next.js 16 · React 19 · TypeScript · Tailwind CSS 4.

## Correrlo

```bash
npm install
npm run dev     # http://localhost:3000
```

## Editar el contenido

Todo el contenido está en `src/content/`:

| Archivo | Qué tiene |
|---|---|
| `profile.ts` | Nombre, rol, presentación, "Sobre mí", redes, ruta del CV |
| `experience.ts` | Experiencia laboral y formación |
| `projects.ts` | Proyectos (el `slug` es la URL `/proyectos/<slug>`) |
| `skills.ts` | Habilidades agrupadas |

La hoja de vida va en `public/cv/hoja-de-vida.pdf` y las imágenes de proyectos en `public/images/projects/`.

## Docs

- [`CLAUDE.md`](CLAUDE.md): arquitectura y convenciones
- [`DESIGN.md`](DESIGN.md): sistema de diseño
- [`docs/`](docs/): bitácora, deuda técnica y planes
