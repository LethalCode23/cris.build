# Deuda técnica — cris.build.ui

Bugs, atajos y pendientes conocidos. **Nunca se borran filas:** cuando una se resuelve, se mueve a
**Resueltas** con fecha, solución y referencia. La historia de cómo se llegó a cada cosa está en
[`BITACORA.md`](./BITACORA.md); las reglas estables, en [`CLAUDE.md`](../CLAUDE.md).

- **Prioridad:** 🔴 rompe una función · 🟠 riesgo o workaround activo · 🟡 limpieza / mejora
- **IDs:** `DT-001`, `DT-002`… correlativos. No se reutilizan y una deuda resuelta conserva su ID.

## Cómo se usa

1. Encuentras un bug, un atajo o algo pendiente → agrega una fila en **Abiertas** con el siguiente ID libre.
2. Lo resuelves → mueve la fila a **Resueltas** (con la fecha, cómo se resolvió y la referencia a la bitácora o al commit).
3. Si un workaround del código depende de una deuda, el comentario del código cita su ID (`// DT-001`).

---

## Abiertas

| ID | Prio | Área | Problema | Dónde | Workaround / siguiente paso | Detectado |
|---|---|---|---|---|---|---|
| DT-002 | 🟡 | CV | Falta el PDF de la hoja de vida | `public/cv/` | Subirlo cuando se haga la sección de hoja de vida | 2026-12-22 |
| DT-004 | 🟡 | SEO | Favicon por defecto y sin imagen Open Graph | `src/app/favicon.ico`, `app/[lang]/layout.tsx` | Favicon propio + `opengraph-image` | 2026-12-22 |
| DT-005 | 🟠 | Navegación | Menú, "Ver proyectos" y "Mejor jugada" apuntan a `#proyectos` y `#hoja-de-vida`, que todavía no existen | `components/layout/Header.tsx`, `content/{es,en}.ts` | `#proyectos` ya existe (2026-12-25). Sigue abierta por `#hoja-de-vida` | 2026-12-22 |
| DT-007 | 🟡 | Banner | La regla del menú en celular es justa: a 375 px "cris.build · Proyectos · Hoja de vida · EN" entra con poco margen (~5 px) y a 360 px se sale | `components/layout/Header.tsx` | 2026-12-25: en `/es` a 375 px se salía ~2 px; corregido con menos relleno en los enlaces. Falta resolver 360 px | 2026-12-22 |
| DT-008 | 🟡 | Proyectos | Falta el enlace de la versión publicada de SweetNest | `content/projects/sweetnest.ts` | Cristian pasa el enlace. Los README de SweetNestUI y SweetNestApp dicen "no está desplegado": corregirlos también | 2026-12-25 |

## Resueltas

| ID | Problema | Solución | Resuelto | Ref. |
|---|---|---|---|---|
| DT-006 | `CLAUDE.md`, `docs/README.md` y `README.md` describían la estructura, los tokens y las rutas anteriores | Reescritos según `DESIGN.md` y `docs/ARQUITECTURA.md`; reglas decididas al día (entrada del banner) | 2026-12-23 | commit docs |
| DT-001 | Contenido de ejemplo inventado | Contenido real de "Publicable" de PERFIL.md, validado por `getContent` | 2026-12-22 | BITACORA |
| DT-003 | Navbar viejo sin menú móvil | Se borró; el menú nuevo entra a 375 px (ver DT-007) | 2026-12-22 | Banner, bloque A |
