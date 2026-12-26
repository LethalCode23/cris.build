# Plan — Proyectos

Contexto: el menú, "Ver proyectos" y "Mejor jugada" apuntan a `#proyectos`, que no existe (DT-005). Esta sección
muestra SweetNest como proyecto destacado y abre su caso completo, donde se ve cómo se tomó cada decisión.

Referencias: [`DESIGN.md`](../../../DESIGN.md) y [`ARQUITECTURA.md`](../../ARQUITECTURA.md).

## Estado

| Bloque | Dueño | Estado | Contenido |
|---|---|---|---|
| 0 | Cristian | ✅ 2026-12-25 | Confirmar los datos del caso |
| A | Claude | ✅ 2026-12-25 | Contenido y tipos |
| B | Claude | ✅ 2026-12-25 | Sección en la página de inicio, quieta |
| C | Claude | ✅ 2026-12-25 | Página del caso, quieta |
| D | Antigravity | ✅ 2026-12-25 | Las jugadas se dibujan al bajar |
| E | Claude | ✅ 2026-12-25 | Revisión en celular, teclado y velocidad |

✅ hecho (con fecha) · ⏳ siguiente · ⬜ pendiente. Detalle de lo hecho → `docs/BITACORA.md`.

Rigen las mismas "Reglas para Claude y Antigravity" de `banner-inicio.md`: un bloque a la vez, un commit por bloque
y revisión visual de Cristian antes del siguiente.

## Decisiones

- **Un solo proyecto, bien contado.** No se rellena con proyectos menores. Los próximos entran en la misma lista.
- **La jugada principal es la doble reserva.** Es la que mejor muestra el perfil de backend.
- **Rutas:** `/es/projects/sweetnest` y `/en/projects/sweetnest`. El cambio de idioma conserva la página.
- **Rojo y verde solo en las jugadas**, siempre con equis y círculo (`DESIGN.md`, regla 1 de color).
- **Paneles con `surface`**, no con vidrio: van sobre fondo liso.
- **Sin librerías nuevas.** Las líneas son SVG y la animación es CSS.
- **Sin cifras inventadas.** Si no hay una medición, se cuenta qué cambió.

---

## Bloque 0 (Cristian): datos

- [x] Lo hice solo, para el programa Professional Developer de Digital House
- [x] No evalué otras soluciones para la doble reserva: el caso no lleva "Lo que descarté"
- [x] Aprobar el texto de "Qué haría distinto hoy" (bloque A)
- [x] Nombre del programa: Professional Developer
- [ ] Opcional: dos o tres capturas de la aplicación, sin datos de personas reales. No frenan ningún bloque
- [x] Versión publicada: el enlace queda pendiente (DT-008). Por ahora el caso enlaza solo al código

## Bloque A (Claude): contenido y tipos

Archivos: `src/content/types.ts`, `src/content/{es,en}.ts`, `src/content/projects/sweetnest.ts`, `src/lib/getContent.ts`.

- [x] Separar la jugada principal (`mainPlay`) de las otras (`plays`)
- [x] `backend: ["Java", "Spring Boot"]`
- [x] Textos de la sección y de la página del caso en `content`, en los dos idiomas
- [x] `role` obligatorio y `next` (qué haría distinto) opcional

```ts
type MainPlay = {
  title: string;
  problem: string;
  steps: string[];      // los movimientos, en orden
  result: string;
  proof?: { label: string; href: string };
};
// En ProjectText: role: string; next?: string[];
```

Borrador de la jugada principal, tomado del código de `SweetNestApp`. Aprobado por Cristian el 2026-12-25:

| | Español |
|---|---|
| Título | Dos personas, la misma habitación, el mismo segundo |
| Problema | Si dos personas reservaban la misma unidad a la vez, las dos podían verla libre. |
| Movimiento 1 | La primera reserva bloquea la unidad en la base de datos (`SELECT … FOR UPDATE`). |
| Movimiento 2 | La segunda espera su turno. |
| Movimiento 3 | Al entrar, revisa las fechas otra vez y ya ve el cruce. |
| Resultado | Solo una reserva se guarda. La otra persona recibe un aviso claro. |
| Prueba | Un test lanza dos reservas simultáneas y exige que solo una pase: `ReservasConcurrencyTests.java` |

| | English |
|---|---|
| Title | Two people, the same room, the same second |
| Problem | If two people booked the same unit at once, both could see it as free. |
| Move 1 | The first booking locks the unit in the database (`SELECT … FOR UPDATE`). |
| Move 2 | The second one waits its turn. |
| Move 3 | Once in, it checks the dates again and sees the clash. |
| Result | Only one booking is saved. The other person gets a clear message. |
| Proof | A test fires two bookings at once and requires that only one goes through: `ReservasConcurrencyTests.java` |

Mi parte:

- **ES:** Lo hice solo, de la base de datos a la interfaz, como proyecto del programa Professional Developer de Digital House.
- **EN:** I built it on my own, from the database to the interface, as a project for Digital House's Professional Developer program.

Qué haría distinto hoy. Aprobado por Cristian el 2026-12-25:

- **ES:** Agregaría una búsqueda con IA, para pedir "algo tranquilo cerca al mar para cuatro personas" en vez de llenar filtros. La IA entendería la búsqueda. Las fechas y la disponibilidad las seguiría validando el backend.
- **EN:** I would add AI search, so you could ask for "somewhere quiet near the sea for four people" instead of filling in filters. AI would understand the request. The backend would still check dates and availability.

**Listo cuando:** el build pasa con los dos idiomas completos.

Notas de cierre:
- La jugada principal se comparó con el código de `SweetNestApp` (bloqueo, segunda revisión y test): coincide.
- La jugada del rango de fechas sale de `plays`: la principal ya cubre el cruce de reservas. Quedan sesión y permisos.
- También se tocó `src/constants/profile.ts`: el enlace al test vive en `LINKS`.

## Bloque B (Claude): sección en el inicio

Archivos: `src/components/projects/{Projects,FeaturedProject,PlayBoard}.tsx`, `src/app/[lang]/page.tsx`.

```
Proyectos
┌───────────────────────────────────────────────────┐
│  SweetNest                                        │
│  Qué es, en una frase            ┌──────────────┐ │
│                                  │  ✕ ──╮       │ │
│  Dos personas, la misma          │      ╰──▶ ○  │ │
│  habitación, el mismo segundo    │   (pizarra)  │ │
│                                  └──────────────┘ │
│  Java, Spring Boot, React                         │
│  [ Ver la jugada ]   Código                       │
└───────────────────────────────────────────────────┘
```

- [x] `<section id="proyectos">` con `<h2>`, y `scroll-margin` para que el título no quede pegado arriba
- [x] `PlayBoard`: SVG con dos reservas que llegan a la misma unidad. Una entra (círculo) y la otra rebota (equis)
- [x] El SVG lleva descripción accesible, y todo lo que dice está también en texto
- [x] En celular, la pizarra va debajo del texto
- [x] "Mejor jugada" en el banner sigue apuntando a `#proyectos`

**Listo cuando:** en diez segundos se entiende qué es SweetNest y qué problema se resolvió.

Notas de cierre:
- "Ver la jugada" todavía no se muestra: su página llega en C. Por ahora se ve "Código" con los dos repos.
- **Para D:** `PlayBoard` es un componente de servidor. Cada flecha es un `<path>` para la línea y otro para la punta.

## Bloque C (Claude): página del caso

Archivos: `src/app/[lang]/projects/[slug]/page.tsx`, `src/components/projects/{CaseStudy,PlayCard}.tsx`,
`src/components/layout/{Header,LanguageSwitch}.tsx`.

Orden de la página:

1. Título, qué es, mi parte, tecnologías y links al código
2. La jugada principal: problema, pizarra grande, movimientos numerados, resultado y prueba
3. Qué haría distinto hoy (si ya está aprobado)
4. Otras dos jugadas, cortas: la sesión vencida y los permisos por API
5. Volver a proyectos

- [x] `generateStaticParams` con idioma y proyecto. Un proyecto que no existe usa `notFound()` (ver ajustes)
- [x] Título, descripción y `alternates.languages` propios de la página
- [x] El menú funciona desde aquí: `/{lang}#proyectos` en vez de `#proyectos`
- [x] El cambio de idioma lleva al mismo caso, no al inicio
- [x] Párrafos de máximo 65 caracteres por línea

Ajustes anotados antes de empezar:
- **404:** con Cache Components puede salir HTTP 200 + `noindex` (regla 4 de `CLAUDE.md`). No se busca un 404 estricto.
- **"Ver la jugada"** se agrega a la sección del inicio en este bloque, cuando exista la página.
- `Header` y `LanguageSwitch` reciben la ruta por props, sin pasar a cliente.
- **Entrada del banner:** `onPlaying` en `src/hooks/useHeroIntro.ts` debe ignorar el video si el estado ya no es
  `waiting`. El límite de 6 s corre desde la carga: quien entre por el caso y vaya pronto al inicio puede ver los datos
  aparecer, ocultarse y volver a entrar. Visto en el código, falta reproducirlo.

**Listo cuando:** le puedo mandar solo este link a un reclutador y se entiende sin ver el resto.

Notas de cierre:
- **Archivos fuera de la lista:** `components/ui/TextLink.tsx` (link de texto que usan el inicio y el caso), `ui/Button.tsx`
  (ahora usa `Link`), `app/[lang]/layout.tsx` (`metadataBase` con el dominio de Vercel, para que `alternates` salga con
  la dirección completa), `Projects`, `FeaturedProject`, `PlayBoard`, `hooks/useHeroIntro.ts` y `DESIGN.md`.
- `PlayBoard` recibe `className` y no trae `max-w` propio: `cn()` solo une clases, no resuelve choques. Quien la usa pone el ancho.
- El problema de la entrada del banner se reprodujo demorando el video (`done` → `playing` → `done`) y quedó corregido.
- **Para D:** `PlayBoard` se usa en el inicio y en el caso. El hook observa cada instancia con su propio `ref`, sin `id`
  ni selectores globales, y `className` se conserva.

## Bloque D (Antigravity): movimiento

Archivos: `src/components/projects/PlayBoard.tsx`, `src/hooks/usePlayBoard.ts`, `src/styles/globals.css`.

- [x] Al entrar en pantalla, una sola vez: se dibujan las dos flechas, la primera llega, la segunda rebota
- [x] Duración total de 2 segundos o menos
- [x] Dibujo con `stroke-dashoffset`, activado con `IntersectionObserver`
- [x] Sin JavaScript o con `prefers-reduced-motion`, la pizarra aparece ya dibujada
- [x] El texto nunca espera a la animación

**Listo cuando:** la animación explica el problema mejor que el dibujo quieto. Si no, se quita.

Notas de cierre:
- `PlayBoard` pasa a `"use client"` (único componente de cliente de proyectos) y cada instancia observa su propio `<svg>` con `IntersectionObserver` (`threshold: 0.3`).
- Secuencia de 1560 ms en `hooks/usePlayBoard.ts`: ambas reservas salen casi a la par (0 y 80 ms); la primera entra a la unidad y dibuja el círculo verde (600–960 ms), mientras la segunda frena frente al bloqueo (`stroke-dashoffset: 20.7`), rebota y cierra con los dos trazos de la equis roja (1240–1560 ms).
- Sin JS no existe `data-play-state` en el SSR y el SVG aparece completo; con `prefers-reduced-motion` pasa directo a `done` sin ocultar ni animar trazos. Los textos, los puntos de origen y la cancha nunca esperan a la animación.
- **Ajuste (Claude, 2026-12-25):** con JS lento la pizarra se veía dibujada y se borraba antes de animarse, y si se salía a
  mitad del dibujo se repetía al volver. Los dos casos se reprodujeron y quedaron corregidos.

## Bloque E (Claude): revisión

- [x] 375, 768, 1280 y 1920 px, en los dos idiomas
- [x] Teclado completo y foco visible
- [x] Links directos: `/es/projects/sweetnest` y `/en/projects/sweetnest`
- [x] Lighthouse en celular: 90 o más en rendimiento y 100 en accesibilidad, en el inicio y en el caso
- [x] DT-005: resuelta en lo que toca a proyectos. Sigue en "Abiertas" por `#hoja-de-vida`
- [ ] **Cristian:** revisión visual, sobre todo si la animación explica mejor que el dibujo quieto (si no, se quita)

Notas de cierre:
- Lo hizo Claude por decisión de Cristian. Lighthouse en celular (rendimiento / accesibilidad): `/es` 97/100, `/en` 98/100
  y el caso 100/100 en los dos idiomas. CLS 0 en todas.
- El menú ya entra a 360 px (DT-007 resuelta).

## Por fuera de este plan

- Hoja de vida
- Imagen para compartir en redes y favicon (DT-004)
- Más proyectos
