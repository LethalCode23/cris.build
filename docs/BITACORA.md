# Bitácora — cris.build.ui

Registro cronológico de lo que se crea y decide. **Agregar una entrada por sesión/fase,
no reescribir las anteriores.** Convenciones y reglas permanentes → `CLAUDE.md`.

---

## 2026-12-22 — Base del proyecto

- Scaffold con `create-next-app` (Next.js 16.5, React 19, TypeScript, Tailwind 4, ESLint, Turbopack, Cache Components).
- Estructura `app → components/{layout,sections,ui} → content` con datos de ejemplo tipados.
- Rutas: `/`, `/experiencia`, `/proyectos`, `/proyectos/[slug]` (estáticas con `generateStaticParams`) y 404.
- Tokens de diseño en `@theme` (base heredada de SweetNest), Manrope, lucide-react.
- Verificado: `npm run build` y `npm run lint` sin errores; rutas revisadas con `next start`.

### Estructura para agentes

Se replicó el esquema de SweetNest: `CLAUDE.md` (reglas estables), `AGENTS.md` (puntero; conserva el bloque que
regenera `next dev`), `DESIGN.md`, `docs/README.md` (índice), `docs/ARQUITECTURA.md`, esta bitácora,
`docs/DEUDA_TECNICA.md` y `docs/planes/{pendientes,en-curso,completados}/` con índice y plantilla de plan.

### Contenido real y banner

- Tokens de `DESIGN.md` (oscuro, Host Grotesk) en `src/styles/`. Contenido de "Publicable" de `docs/PERFIL.md`
  en es y en, con `getContent` que rompe el build ante datos vacíos o pendientes. `PERFIL.md` en `.gitignore`.
- Plan del banner validado contra DESIGN y ARQUITECTURA y repartido entre Claude y Antigravity:
  [`planes/en-curso/banner-inicio.md`](./planes/en-curso/banner-inicio.md). Bloque 0 cerrado con el commit base.
