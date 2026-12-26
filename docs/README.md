# Documentación — cris.build

Documentación del portafolio. El README principal está en la [raíz del repositorio](../README.md).

| Documento | Contenido |
| :--- | :--- |
| [ARQUITECTURA.md](./ARQUITECTURA.md) | Carpetas, quién hace qué, las 7 reglas y los nombres. |
| [../DESIGN.md](../DESIGN.md) | Colores, degradado, vidrio, tipografía, formas, animación y el código de `tokens.css`. |
| [BITACORA.md](./BITACORA.md) | Registro cronológico: una entrada por sesión/fase. |
| [planes/](./planes/) | Planes por estado: `pendientes/`, `en-curso/`, `completados/`. Plantilla en [`planes/_plantilla.md`](./planes/_plantilla.md). |
| [DEUDA_TECNICA.md](./DEUDA_TECNICA.md) | Bugs, atajos y pendientes: abiertos y resueltos (`DT-xxx`). |

Las reglas estables del proyecto y el flujo de planes están en [`CLAUDE.md`](../CLAUDE.md).

`PERFIL.md` (datos de Cristian, fuente de `src/content/`) es local: está en `.gitignore` y no se sube.
`LOGROS.md` (plan de logros y notas privadas) tampoco se sube.

## Convenciones

- Español, tablas Markdown, checklists con `- [ ]`.
- Lo que se hace en cada sesión va como entrada nueva en `BITACORA.md` (no se crean documentos de sesión sueltos).
- Verificación de calidad: `npm run build` + `npm run lint`.
