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
| DT-004 | 🟡 | SEO | Favicon por defecto y sin imagen Open Graph | `src/app/favicon.ico`, `app/[lang]/layout.tsx` | Favicon propio + `opengraph-image` | 2026-12-22 |
| DT-008 | 🟡 | Proyectos | Falta el enlace de la versión publicada de SweetNest | `content/projects/sweetnest.ts` | Cristian pasa el enlace. Los README de SweetNestUI y SweetNestApp dicen "no está desplegado": corregirlos también | 2026-12-25 |
| DT-009 | 🟡 | Contenido | Falta el correo público, y el permiso de la empresa para contar como jugada completa el trabajo sin conexión. Los logros y los otros trabajos ya están (Logros, 2026-12-26) | `docs/PERFIL.md`, `constants/profile.ts` | El correo va en `CONTACT.email`. Después, `npm run cv` | 2026-12-26 |
| DT-010 | 🟡 | Rendimiento | Lighthouse en celular da entre 78 y 97 en el inicio con el mismo build. A veces aparece una tarea de 300 a 650 ms que no viene de ningún script, cerca de los 0,85 s. Ya pasaba antes de Logros. El caso da 100. Con la traza (banner v2): la tarea dura unos 150 ms reales y usa 1 a 3 ms de procesador, o sea que el navegador espera algo y no corre código de la página. Salió en 4 de 11 corridas antes del banner v2 y en 6 de 11 después | Banner del inicio (`components/hero/`), por confirmar | Medir con el sitio publicado y el equipo sin carga; si sigue, revisar la carga del video | 2026-12-26 |
| DT-011 | 🟡 | Banner | Al cambiar de idioma con el enlace, el carrusel queda quieto y sin botón de pausa hasta recargar. React vuelve a crear `<html>` y se pierde `data-intro`, del que depende el CSS. Ya pasaba antes del modo claro | `lib/heroIntro.ts`, `hooks/useHeroIntro.ts` | Reponer `data-intro="done"` al montar, como hace `ThemeSwitch` con `data-theme` | 2026-12-26 |

## Resueltas

| ID | Problema | Solución | Resuelto | Ref. |
|---|---|---|---|---|
| DT-005 | Menú, "Ver proyectos" y "Mejor jugada" apuntaban a secciones que no existían | `#proyectos` y `#hoja-de-vida` existen y se llega a ellas desde el inicio y desde el caso | 2026-12-26 | Hoja de vida, bloques C y F |
| DT-002 | Faltaba el PDF de la hoja de vida | `npm run cv` genera los dos idiomas con los datos de la página | 2026-12-26 | Hoja de vida, bloque E |
| DT-007 | El menú en español entraba justo a 375 px y se salía a 360 px | Menos relleno en los enlaces, y un poco menos por debajo de 375 px. Revisar otra vez si se suman enlaces | 2026-12-25 | Proyectos, bloques C y E |
| DT-006 | `CLAUDE.md`, `docs/README.md` y `README.md` describían la estructura, los tokens y las rutas anteriores | Reescritos según `DESIGN.md` y `docs/ARQUITECTURA.md`; reglas decididas al día (entrada del banner) | 2026-12-23 | commit docs |
| DT-001 | Contenido de ejemplo inventado | Contenido real de "Publicable" de PERFIL.md, validado por `getContent` | 2026-12-22 | BITACORA |
| DT-003 | Navbar viejo sin menú móvil | Se borró; el menú nuevo entra a 375 px (ver DT-007) | 2026-12-22 | Banner, bloque A |
