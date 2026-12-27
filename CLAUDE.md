# CLAUDE.md — cris.build (portafolio)

Arquitectura y reglas **estables** del sitio. **Mantener corto y vigente.**
- El estado de lo que se está construyendo va en los planes (`docs/planes/`), no acá.
- El registro cronológico de lo que se hace va en `docs/BITACORA.md`.
- `AGENTS.md` apunta a este archivo (el bloque `nextjs-agent-rules` lo regenera `next dev`; no borrarlo).

## Qué es

Portafolio de Cristian: una sola página en español (`/es`) e inglés (`/en`); `/` redirige a `/es`.
Next.js 16 (App Router, Turbopack, **Cache Components** activado) · React 19 · TypeScript · Tailwind CSS 4.
Host Grotesk, modos claro y oscuro. Sin backend: el contenido es TypeScript en `src/content/`.
`lucide-react` solo se usa en los datos del banner, la pausa del carrusel, el botón de modo (`ThemeSwitch`), los badges de "Más trabajos" y el icono de descarga de `components/ui/Button.tsx`.

**Next 16 cambió APIs.** Antes de usar algo de Next que no esté ya en el código, leer la guía en
`node_modules/next/dist/docs/`.

## Comandos

```bash
npm run dev      # http://localhost:3000 → /es
npm run build
npm run lint
npm run cv       # regenera los PDF de public/cv/ (necesita Chrome)
```
Verificación de cualquier cambio = `npm run build` + `npm run lint` (baseline: 0 problemas).

## Arquitectura y convenciones

Fuente de verdad: **[`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md)** (carpetas, quién hace qué, sus 7 reglas y nombres).
Leerla antes de crear archivos. Resumen para ubicarse:

- **Flujo:** `app/[lang]/page.tsx` pide el contenido con `getContent(lang)` (`lib/getContent.ts`) y arma las secciones
  → `components/<sección>/` (`hero/`, `layout/`…) → `components/ui/`. Solo las páginas llaman a `getContent`.
- **Contenido:** `src/content/{es,en}.ts` (`satisfies SiteContent`), proyectos en `src/content/projects/` con los dos
  idiomas obligatorios. Tipos en `src/content/types.ts`. `getContent` rompe el build si hay textos vacíos o pendientes.
  Datos que no cambian con el idioma (nombre, enlaces, video) en `src/constants/profile.ts`.
  Si cambia un dato de la hoja de vida, correr `npm run cv`: el PDF sale del mismo contenido.
- **Ningún texto visible se escribe dentro de un componente:** sale de `content`.
- **Idiomas:** `lib/i18n.ts` (`locales`, `isLocale`). Layout raíz en `app/[lang]/layout.tsx`.
- **Rutas dinámicas:** `params` es una `Promise` (`await params`), tipar con `PageProps<"/ruta">` / `LayoutProps<"/ruta">`.
  Con Cache Components no existe `dynamicParams`: `generateStaticParams` + `notFound()`.
- **Servidor por defecto.** `"use client"` solo en el componente que envuelve una animación o interacción
  (hoy: `components/hero/HeroStage.tsx`, `components/hero/TechStrip.tsx`, `components/layout/ThemeSwitch.tsx` y `components/projects/PlayBoard.tsx`). Un hook por animación en `hooks/`, con todos sus tiempos adentro.
- **Estilos:** fuente de verdad visual **[`DESIGN.md`](DESIGN.md)**. Tokens en `src/styles/tokens.css` (`background`,
  `surface`, `border`, `foreground`, `muted`, `brand`…); los colores de Tailwind están desactivados (`--color-*: initial`).
  Nada de hex sueltos. `glass` solo en lo que flota; `bg-hero` solo detrás del video. Clases condicionales con `cn()`
  de `lib/utils.ts`. Clases de Tailwind siempre literales (no armadas en tiempo de ejecución).
- Código en inglés; UI y documentos en español.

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
2. Entrada del banner: el estado vive en `<html data-intro>` (`waiting` / `playing` / `done`), lo fija el script de
   `lib/heroIntro.ts` antes del primer pintado y lo avanza `hooks/useHeroIntro.ts`. Sin JS se ve todo con el poster.
3. Si el video corrió, queda su último fotograma: el poster no se pinta después (evita un LCP tardío).
4. Un idioma o ruta que no existe responde con `notFound()` (con Cache Components puede salir HTTP 200 + `noindex` por
   el streaming; es lo esperado).
5. Modo claro y oscuro: vive en `<html data-theme>` y lo fija `lib/theme.ts` antes del primer pintado (lo guardado y, si no, el del
   equipo). El claro solo cambia los valores de `tokens.css`; `light:` es para lo que un token no resuelve. Sin JS queda el oscuro.
   Las fotos del banner van sin `preload` ni `loading="eager"`: se descargarían las de los dos modos.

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

- `DESIGN.md`: colores, degradado, vidrio, tipografía, formas, animación y el código de `tokens.css`
- `docs/ARQUITECTURA.md`: carpetas, quién hace qué, reglas y nombres
- `docs/README.md`: índice de la documentación
- `docs/BITACORA.md`: registro cronológico · `docs/planes/`: planes por estado (ver arriba)
- `docs/DEUDA_TECNICA.md`: bugs y pendientes, abiertos y resueltos
- `docs/PERFIL.md`: datos de Cristian (local, en `.gitignore`)
- `docs/LOGROS.md`: plan de logros y notas privadas (local, en `.gitignore`; nunca se sube ni se copia)
