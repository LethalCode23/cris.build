# Documentación — cris.build.ui

Documentación del portafolio. El README principal está en la [raíz del repositorio](../README.md).

| Documento | Contenido |
| :--- | :--- |
| [ARQUITECTURA.md](./ARQUITECTURA.md) | Capas, mapa de rutas, modelo de contenido y renderizado (Cache Components). |
| [../DESIGN.md](../DESIGN.md) | Sistema de diseño (tokens, tipografía, componentes `ui/`). |
| [BITACORA.md](./BITACORA.md) | Registro cronológico: una entrada por sesión/fase. |
| [planes/](./planes/) | Planes por estado: `pendientes/`, `en-curso/`, `completados/`. Plantilla en [`planes/_plantilla.md`](./planes/_plantilla.md). |
| [DEUDA_TECNICA.md](./DEUDA_TECNICA.md) | Bugs, atajos y pendientes: abiertos y resueltos (`DT-xxx`). |

Las reglas estables del proyecto y el flujo de planes están en [`CLAUDE.md`](../CLAUDE.md).

## Convenciones

- Español, tablas Markdown, checklists con `- [ ]`.
- Lo que se hace en cada sesión va como entrada nueva en `BITACORA.md` (no se crean documentos de sesión sueltos).
- Verificación de calidad: `npm run build` + `npm run lint`.
