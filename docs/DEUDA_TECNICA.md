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
| DT-001 | 🟠 | Contenido | Perfil, experiencia, proyectos y skills son datos de ejemplo | `src/content/` | Reemplazar con los datos reales | 2026-12-22 |
| DT-002 | 🔴 | CV | Falta el PDF: "Descargar CV" responde 404 | `public/cv/hoja-de-vida.pdf` (`profile.cvUrl`) | Subir el PDF con ese nombre o cambiar `cvUrl` | 2026-12-22 |
| DT-003 | 🟡 | Layout | Navbar sin menú móvil: en pantallas angostas los enlaces quedan apretados | `components/layout/Navbar.tsx` | Menú desplegable bajo `sm` | 2026-12-22 |
| DT-004 | 🟡 | SEO | Favicon por defecto y sin imagen Open Graph | `src/app/favicon.ico`, `layout.tsx` | Favicon propio + `opengraph-image` | 2026-12-22 |

## Resueltas

| ID | Problema | Solución | Resuelto | Ref. |
|---|---|---|---|---|
