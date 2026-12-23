# CLAUDE.md — cris.build.ui (portafolio)

Arquitectura y reglas **estables** del sitio. **Mantener corto y vigente.**
- El estado de lo que se está construyendo va en los planes (`docs/planes/`), no acá.
- El registro cronológico de lo que se hace va en `docs/BITACORA.md`.
- `AGENTS.md` apunta a este archivo (el bloque `nextjs-agent-rules` lo regenera `next dev`; no borrarlo).

## Qué es

Portafolio personal: perfil, experiencia, proyectos y hoja de vida descargable.
Next.js 16 (App Router, Turbopack, **Cache Components** activado) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react.
Sin backend: todo el contenido vive en `src/content/`.

**Next 16 cambió APIs.** Antes de usar algo de Next que no esté ya en el código, leer la guía en
`node_modules/next/dist/docs/`.

## Comandos

```bash
npm run dev      # http://localhost:3000
npm run build
npm run lint
```
Verificación de cualquier cambio = `npm run build` + `npm run lint` (baseline: 0 problemas).

## Arquitectura y convenciones (seguir el estilo existente, no inventar otro)

Detalle (mapa de rutas, modelo de contenido, renderizado) en `docs/ARQUITECTURA.md`; acá solo las reglas.

- **Capas:** `app/` (rutas) → `components/sections/` (bloques de página) → `components/ui/` (primitivos)
  → `content/` (datos) tipados con `types/content.ts`. Los componentes **nunca** tienen textos de contenido
  hardcodeados: los leen de `content/`.
- **Rutas:** `/` · `/experiencia` · `/proyectos` · `/proyectos/[slug]` · 404 en `app/not-found.tsx`.
  URLs en español. Ruta nueva → actualizar la tabla de `docs/ARQUITECTURA.md`.
- **Rutas dinámicas:** `params` es una `Promise` (`await params`), tipar con `PageProps<"/ruta">`.
  Con Cache Components no existe `dynamicParams`: usar `generateStaticParams` + `notFound()` si el slug no existe.
- **Server Components por defecto.** `"use client"` solo cuando haga falta estado/efectos del navegador.
- **Estilos:** Tailwind con los tokens de `@theme` en `src/app/globals.css` (`text-ink`, `bg-surface`, `border-border`,
  `bg-primary`…). **[`DESIGN.md`](DESIGN.md)** es la fuente de verdad visual. Nada de hex sueltos ni colores de la paleta
  por defecto de Tailwind (`blue-500`, etc.). Clases condicionales con `cn()` de `lib/utils.ts`.
- **Iconos:** lucide-react, 16px junto a texto, `aria-hidden` cuando son decorativos. lucide 1.x no trae logos de marcas.
- **Hoja de vida:** el PDF va en `public/cv/` y la ruta se configura en `profile.cvUrl`.
- **Imágenes de proyectos:** `public/images/projects/`, con `next/image`.
- Español en la UI y en los docs.

## Datos personales y commits (obligatorio)

- **`docs/PERFIL.md` tiene toda la información personal y profesional de Cristian.** Es la fuente de verdad de
  `src/content/`. Está en `.gitignore`: **nunca se commitea, se sube ni se copia** a otro archivo, servicio o repo.
  - A la página solo pasa la sección "Publicable". "Por confirmar", "Metas" y "En estudio" no se publican.
  - Lo marcado `[PENDIENTE]` no se muestra ni se inventa (ni logros, ni cifras, ni fechas). `getContent` rompe el build si se cuela.
- **Los commits se hacen solo con el usuario de git de Cristian** (`git config user.name` / `user.email`),
  **sin** la línea `Co-Authored-By` de Claude ni ninguna otra atribución. No cambiar `git config` ni usar `--author`.
  - El repo es público (`github.com/LethalCode23/cris.build`). El correo de los commits es el privado de GitHub
    (`142959316+LethalCode23@users.noreply.github.com`), configurado en `.git/config` de este repo; el correo personal
    no debe aparecer en ningún commit.
  - El push lo hace Cristian.

## Reglas ya decididas (no volver a preguntar)

1. Sin backend ni CMS: el contenido es TypeScript en `src/content/`.
2. Un slug de proyecto desconocido responde con la UI 404 vía `notFound()` (HTTP 200 + `noindex` por el streaming
   de Cache Components; es lo esperado, no un bug).
3. La base visual sale del sistema de SweetNest hasta que exista el plan de identidad propia.

## Flujo de planes

```
docs/planes/
  pendientes/    # planes aprobados que todavía no se empezaron
  en-curso/      # lo que se está implementando (idealmente uno solo)
  completados/   # cerrados; no se editan más
```
- Plan nuevo → copiar `docs/planes/_plantilla.md` a `docs/planes/pendientes/<tema>.md` (kebab-case). Al empezar → `git mv` a `en-curso/`; al cerrar → `completados/`.
- Cada plan lleva arriba un bloque **Estado** por fase (✅ hecho / ⏳ siguiente / ⬜ pendiente).
- Al cerrar una fase: actualizar el Estado del plan + una entrada en `docs/BITACORA.md`.
- **Bugs, atajos y pendientes → `docs/DEUDA_TECNICA.md`** (`DT-xxx`; las resueltas pasan a "Resueltas", nunca se borran).
- Si se decide una regla nueva que va a durar, se suma a "Reglas ya decididas".

**Qué hay pendiente:** leer primero `docs/planes/README.md` (índice de todos los planes por estado; mantenerlo al día).

## Trampas del entorno

- **Rename solo de mayúsculas en Windows** (`core.ignorecase=true`): usar `git rm --cached <viejo>` + `git add <nuevo>`.

## Docs

- `DESIGN.md`: tokens, tipografía, componentes y reglas visuales
- `docs/README.md`: índice de la documentación
- `docs/ARQUITECTURA.md`: capas, rutas, modelo de contenido, renderizado
- `docs/BITACORA.md`: registro cronológico · `docs/planes/`: planes por estado (ver arriba)
- `docs/DEUDA_TECNICA.md`: bugs y pendientes, abiertos y resueltos
