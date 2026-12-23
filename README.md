# cris.build

Portafolio personal en una sola página, en español (`/es`) e inglés (`/en`).
Next.js 16 · React 19 · TypeScript · Tailwind CSS 4.

## Correrlo

```bash
npm install
npm run dev     # http://localhost:3000 → /es
```

## Editar el contenido

| Dónde | Qué tiene |
|---|---|
| `src/content/es.ts` y `src/content/en.ts` | Textos de la página en cada idioma (perfil, experiencia, formación, habilidades, banner, menú) |
| `src/content/projects/` | Un archivo por proyecto, con su texto en los dos idiomas |
| `src/content/types.ts` | La forma que debe tener el contenido |
| `src/constants/profile.ts` | Lo que no cambia con el idioma: nombre, enlaces, rutas del video |
| `public/hero/` | Video del banner y su poster |

El build falla si falta un idioma o queda un texto vacío o marcado como pendiente.

## Docs

- [`CLAUDE.md`](CLAUDE.md): reglas del proyecto
- [`DESIGN.md`](DESIGN.md): sistema visual
- [`docs/`](docs/): arquitectura, bitácora, deuda técnica y planes
