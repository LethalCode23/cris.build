# Plan: banner de inicio

El video en el centro, los datos a los lados y tres pestañas para cambiar la información.

Referencias: [`DESIGN.md`](../../../DESIGN.md) y [`ARQUITECTURA.md`](../../ARQUITECTURA.md).

## Estado

| Bloque | Dueño | Estado | Contenido |
| :--- | :--- | :--- | :--- |
| 0 | Claude | ✅ 2026-12-22 | Plan en el repo y commit base |
| A | Claude | ✅ 2026-12-22 | Banner quieto: imagen final, nombre, datos, menú y contenido en es y en |
| B | Antigravity | ✅ 2026-12-22 | Pestañas para cambiar los datos |
| C | Claude | ✅ 2026-12-22 | Video y entrada |
| D | Antigravity | ✅ 2026-12-22 | Animación al pasar el mouse |
| E | Antigravity | ✅ 2026-12-23 | Revisión en celular, teclado y velocidad (queda prueba real de Cristian) |

✅ hecho (con fecha) · ⏳ siguiente · ⬜ pendiente. Detalle de lo hecho → `docs/BITACORA.md`.

## Reglas para Claude y Antigravity

1. Antes de empezar: leer `AGENTS.md` → `CLAUDE.md`, `DESIGN.md`, `docs/ARQUITECTURA.md` y este plan completo.
2. Tocar solo los archivos que la lista del bloque nombra. Si hace falta otro, anotarlo en el bloque y explicar por qué.
3. Al cerrar un bloque: `npm run lint` + `npm run build` limpios, marcar ✅ con fecha en Estado y agregar una
   entrada en `docs/BITACORA.md`.
4. **Un commit por bloque con el usuario de git de Cristian, sin `Co-Authored-By` ni otra atribución.**
   No cambiar `git config` ni usar `--author`.
5. El siguiente bloque empieza solo después de la revisión visual de Cristian.
6. `docs/PERFIL.md` no se commitea ni se copia. Los textos salen de `src/content/` a través de `getContent`.

## Decisiones

| Tema | Decisión |
| :--- | :--- |
| Textos | En código (`src/content/`), nunca dentro del video |
| Animación | CSS. No se instala ninguna librería para el banner |
| Cambio de datos | Lo hace la persona con pestañas de texto. No avanza solo |
| Video | Una vez por visita, sin sonido, termina en la pose |
| Primer grupo | Perfil: es lo que ve quien no toca las pestañas |
| Menú | En el bloque A. Proyectos → `#proyectos`, Hoja de vida → `#hoja-de-vida`; ES/EN cambia la ruta |

## Revisión de diseño (2026-12-22)

Ajustes al plan original después de compararlo con `DESIGN.md` y `ARQUITECTURA.md`:

| # | Hallazgo | Ajuste |
| :--- | :--- | :--- |
| 1 | Tres puntos sin texto no dicen qué hay en cada grupo | `StatTabs`: 3 `<button>` con el nombre visible, el activo en `brand` con texto oscuro (regla 2 de color), 44 px, `aria-pressed`. Sobre `background` van con `surface`, no con vidrio |
| 2 | Un `content/hero.ts` aparte duplicaría los datos y saltaría `getContent` | El banner vive en `SiteContent.hero` dentro de `es.ts`/`en.ts` y llega por props |
| 3 | "Fuera de la cancha" tenía un solo dato | Dos datos: Deporte / Fútbol y Pasatiempo / Videojuegos (en: Sport / Football, Hobby / Video games) |
| 4 | La entrada pasa de ~2,5 s a 4 s | Se actualiza `DESIGN.md`. El degradado queda en 62 % y 100 % |
| 5 | La placa del nombre es de vidrio | Se agrega a la lista de "Vidrio" en `DESIGN.md` |
| 6 | `useLineupIntro` en ARQUITECTURA vs `useHeroIntro` en el plan | Queda `useHeroIntro.ts` |
| 7 | Para que funcione sin JS, el SSR tiene que mostrar todo; si después JS oculta, parpadea | Script en línea en `<head>` que marca `data-js` antes de pintar. El CSS oculta solo bajo `[data-js][data-intro="waiting"\|"playing"]` |
| 8 | El LCP puede retrasarse si el nombre aparece tarde | En C se mide con Lighthouse en celular apenas funcione. Si baja de 90: frase y botón visibles desde el inicio, y el nombre entra con `transform` en vez de `opacity: 0` |
| 9 | Los textos del menú, las pestañas y el botón | Salen de `content` (`hero.cta`, `hero.tabsLabel`, `nav.*`) |
| 10 | "Mejor jugada" enlaza a SweetNest, que todavía no tiene página | `Stat.href` opcional; por ahora `#proyectos` |
| 11 | El contraste de `muted` sobre vidrio da ≈ 5:1, pero detrás va el video | En E se mide sobre el fotograma más claro |

## Distribución

Escritorio:

```
┌──────────────────────────────────────────────┐
│  cris.build        Proyectos  Hoja de vida  ES/EN │
│                                              │
│  [ dato 1 ]          VIDEO         [ dato 3 ]  │
│  [ dato 2 ]                        [ dato 4 ]  │
│              ┌──────────────┐                │
└──────────────│   Cristian   │────────────────┘
               └──────────────┘
          [ Perfil ]  Juego  Fuera de la cancha
        Frase principal     [ Ver proyectos ]
```

Celular (menos de 768 px): menú, video, nombre, datos en dos columnas, pestañas, frase y botón.

## Tipos

```ts
type Stat = { label: string; value: string; href?: string };
type StatGroup = {
  id: "profile" | "game" | "off-pitch";
  name: string; // texto de la pestaña: "Perfil"
  left: Stat[];
  right: Stat[];
};
// SiteContent.hero = { groups: StatGroup[]; tabsLabel: string; cta: string }
// SiteContent.nav  = { home: string; projects: string; resume: string; switchLanguage: string }
```

`HeroStage` es el único componente con estado. Los demás reciben props.

---

## Bloque 0 (Claude): preparación ✅

- [x] Este plan en `docs/planes/en-curso/` y en el índice
- [x] Commit base con todo lo anterior
- [x] **Cristian:** último fotograma del video en `public/hero/hero-poster.webp` (1280×720)

## Bloque A (Claude): banner quieto + menú ✅

Archivos: `src/content/{types,es,en}.ts`, `src/app/[lang]/{layout,page}.tsx`,
`src/components/hero/{Hero,HeroVideo,StatCard,StatTabs}.tsx`, `src/components/layout/{Header,LanguageSwitch}.tsx`,
`src/components/ui/Button.tsx`, `src/styles/{tokens,globals}.css`, `DESIGN.md`, `docs/ARQUITECTURA.md`.

- [x] `SiteContent.hero` y `SiteContent.nav` en es y en, desde "Publicable"
- [x] Panel con `bg-hero`, `rounded-panel` y la imagen final (o solo el degradado si no hay poster)
- [x] Nombre en `<h1>` con `text-name`, sobre la placa de vidrio
- [x] `StatCard` con `glass`: etiqueta en `muted` 14 px, valor en `foreground` 16–18 px/600
- [x] `StatTabs` visible pero sin comportamiento (Perfil fijo). Las pestañas son del bloque B
- [x] Menú de vidrio con cambio de idioma real
- [x] Distribución de escritorio y de celular
- [x] Estilos base: fondo `background`, texto 17 px/1.6, foco visible en `brand`
- [x] Borrar los `ui/` viejos; `ui/Button.tsx` nuevo para "Ver proyectos"
- [x] Actualizar `DESIGN.md` (degradado 62 % y 100 %, entrada de 4 s, placa de vidrio) y `ARQUITECTURA.md` (`useHeroIntro`)

**Listo cuando:** se entiende quién soy y qué hago sin video ni animación.

Notas para los bloques siguientes:
- El video (1280×720, 4,08 s, sin audio) trae el degradado y la cancha. `HeroVideo` ocupa el alto del panel con
  proporción 16:9 y se centra; a los lados sigue `bg-hero`. En C, el `<video>` va en ese mismo contenedor.
- `--hero-h` (en `Hero.tsx`) es el alto del panel; la placa del nombre está centrada sobre su borde inferior.
- Los datos van a los lados desde `lg` (1024 px). Entre 768 y 1023 px usan la distribución de celular, porque a 768 px
  no hay espacio a los lados del video sin tapar a la persona.
- En celular las dos columnas usan `subgrid` para que las filas coincidan; B debe mantener el alto fijo con eso en cuenta.
- `StatTabs` ya tiene el estilo final; B le agrega el estado desde `HeroStage`.

## Bloque B (Antigravity): pestañas ✅

Archivos: `src/components/hero/{StatTabs,HeroStage}.tsx` (nuevo `HeroStage`, `"use client"`), el armado en `Hero.tsx`
y `src/styles/globals.css` (agregado para las `@keyframes` de salida y entrada lateral de los datos sin librerías).

- [x] `HeroStage` guarda el grupo activo y es el único componente de cliente
- [x] Tres `<button>` con su texto visible, `aria-pressed` en el activo
- [x] Activo en `brand` con texto oscuro. Zona de toque de 44 px
- [x] Al cambiar, los datos viejos salen en 150 ms y los nuevos entran desde su lado en 350 ms, con 60 ms entre uno y otro
- [x] El espacio de los datos no cambia de alto, para que nada salte
- [x] El cambio se anuncia al lector de pantalla con `aria-live="polite"`
- [x] Los tres grupos salen en el HTML, con los inactivos en `hidden`
- [x] Con `prefers-reduced-motion`, el cambio es inmediato

**Listo cuando:** se recorren los tres grupos con mouse, dedo y teclado.

Notas para los bloques siguientes:
- `HeroStage` ya envuelve el panel con `HeroVideo`, el slot `header`, los tres grupos de datos (`dl[data-side="left"|"right"] > div`), la placa del nombre y `StatTabs` (la frase y el botón principal quedan fuera en `Hero.tsx`, visibles desde el inicio). En C puedes poner `data-intro` directo en `HeroStage` sin necesidad de tocar `Hero.tsx`.
- `data-phase="exiting" | "entering"` solo se activa tras el primer clic en una pestaña y vuelve a `idle` (`undefined`) al terminar los 350 ms + escalonado, así no interfiere con la animación inicial de C ni con el `transform` de hover en D.

## Bloque C (Claude): video y entrada ✅

Archivos: `src/hooks/useHeroIntro.ts`, `src/components/hero/{HeroStage,HeroVideo}.tsx`, script en línea de
`src/app/[lang]/layout.tsx` y el CSS de la entrada.

Tres estados en `HeroStage`, con `data-intro`:

| Estado | Qué se ve |
| :--- | :--- |
| `waiting` | Solo el degradado, mientras carga el video |
| `playing` | Corre el video y entran los textos |
| `done` | Todo en su lugar |

Tiempos desde que el video empieza a correr:

| Segundo | Qué pasa |
| :--- | :--- |
| 0 | Se dibuja la cancha y entro caminando (ya viene en el video) |
| 2,1 | Sube la placa con el nombre |
| 2,7 | Entran los datos, uno cada 0,25 s: izquierda y luego derecha |
| 3,8 | Aparecen las pestañas |

- [x] `<video muted playsInline preload="auto">`, sin controles y con `aria-hidden="true"`
- [x] Los tiempos arrancan con el evento `playing`, no al cargar la página
- [x] No usar la imagen final como `poster`: se vería la pose antes de entrar caminando
- [x] Si el navegador bloquea el video, falla o tarda más de 3 s, pasar a `done` con la imagen final
- [x] `sessionStorage` para no repetir la entrada en la misma visita
- [x] Con `prefers-reduced-motion`, ir directo a `done` y no descargar el video (el `src` se pone desde JS)
- [x] Sin JavaScript se ve todo el contenido, sin parpadeo (hallazgo 7)
- [x] Lighthouse en celular apenas funcione (hallazgo 8)

**Listo cuando:** nombre y datos entran a tiempo con el video, también con internet lento.

Notas de cierre:
- **Archivos fuera de la lista:** `src/lib/heroIntro.ts` (clave de sessionStorage y script previo al pintado, compartido por el
  layout y el hook) y `src/app/[lang]/page.tsx` (pasa `HERO_MEDIA.video`).
- El estado vive en `<html data-intro>` y no en `HeroStage`: el script corre en `<head>`, antes de que exista el `<body>`.
  Si el hook nunca monta, el script pasa a `done` a los 6 s.
- Solo el panel hace la entrada (decisión de Cristian): menú, frase y botón visibles desde el inicio.
- Si el video corrió, al final queda su último fotograma y el poster nunca se pinta (evita un LCP tardío).
  El poster solo aparece sin JS, con movimiento reducido, con la entrada ya vista o en el fallback.
- Lighthouse en celular: rendimiento **98**, LCP 2,3 s, CLS 0. No hizo falta el ajuste de la placa (hallazgo 8).
  Accesibilidad 96 durante la entrada: axe mide las tarjetas a mitad de su aparición. En el estado final (movimiento reducido)
  da **100**, y rendimiento 99.
- **2026-12-23, decisión de Cristian:** la entrada corre en cada carga de la página (antes, una vez por pestaña con
  `sessionStorage`). Cambiar de idioma no la repite: es navegación del cliente y `<html>` ya está en `done`.
- **Para D:** `StatCard` también recibe la animación de entrada (`[data-group] dl > div` en `globals.css`). El hover no debe
  usar `transform` en la misma propiedad sin probarlo con la entrada; `translate` o un envoltorio interno evita el choque.

## Bloque D (Antigravity): al pasar el mouse ✅

Archivos: `src/components/hero/StatCard.tsx` y `src/styles/globals.css`.

Una sola idea: el dato se comporta como vidrio y le pega la luz.

- [x] La tarjeta sube 4 px y el borde se aclara, en 200 ms
- [x] Un brillo suave de `brand-soft` sigue el mouse dentro de la tarjeta (variables CSS actualizadas con `pointermove`)
- [x] Al salir, vuelve a su lugar con la misma suavidad
- [x] Solo con `@media (hover: hover)`: en celular no aplica
- [x] Con `prefers-reduced-motion`, solo cambia el borde
- [x] El cursor sigue normal: la tarjeta no es un botón. Excepción: "Mejor jugada", que es un link y tiene el mismo efecto con foco de teclado

Si el brillo distrae en la revisión, es lo primero que se quita.

**Listo cuando:** se siente la respuesta sin que distraiga de leer.

Notas de cierre:
- La elevación usa la propiedad `translate` (`0 -4px`) en lugar de `transform`, así no choca con `intro-rise` (bloque C) ni con el cambio de pestañas (bloque B).
- `StatCard` no lleva `"use client"` propio porque ya vive dentro del árbol de `HeroStage`; las coordenadas `--glow-x` y `--glow-y` se escriben directo en el nodo DOM sin re-renders de React.
- En "Mejor jugada", el `<a>` cubre toda la tarjeta con `after:inset-0` (supera el mínimo de 44 px y mantiene cursor de enlace), y `:has(a:focus-visible)` replica la elevación, el borde claro, el brillo centrado y el anillo de foco en `brand`.

## Bloque E (Antigravity): revisión ✅

Archivos: `src/components/layout/LanguageSwitch.tsx` y `src/styles/globals.css` (ajustes menores detectados en la revisión),
`docs/BITACORA.md` y `docs/DEUDA_TECNICA.md`.

- [x] 375, 768, 1280 y 1920 px
- [x] Teclado completo, con el foco siempre visible
- [x] Textos en inglés: ninguno se corta
- [x] Lighthouse en celular: 90 o más en rendimiento y 100 en accesibilidad
- [x] Contraste de `muted` sobre el fotograma más claro del video
- [x] Resultado en `docs/BITACORA.md`. Lo que no se arregle va a `docs/DEUDA_TECNICA.md` como `DT-xxx`
- [ ] **Cristian:** Chrome, Safari en iPhone, Firefox y un celular real (que el vidrio no trabe el movimiento)

Notas de cierre:
- 375, 768, 1280 y 1920 px en `/es` y `/en` (las 3 pestañas): 0 px de salto vertical al cambiar de grupo, sin scroll horizontal, sin textos cortados y todos los botones/enlaces ≥ 44 px. A 375 px el menú entra en una fila sin recortes (`DT-007` queda solo para `< 360 px` o si se agregan enlaces).
- Ajustes aplicados durante la auditoría: en `LanguageSwitch.tsx` se separó `sm:px-4 text-[16px]`, se quitó `lang={target}` (el `aria-label` está en el idioma actual) y se antepuso la sigla visible en `aria-label` (`"ES, View in Spanish"`) para cumplir WCAG 2.5.3 (`label-content-name-mismatch` en `/en`); en `globals.css` se fijó `outline-color: var(--color-brand)` base en `a, button` para que `transition-colors` no retrase la aparición del foco al tabular rápido.
- Lighthouse celular tras los ajustes: **98** en rendimiento y **100** en accesibilidad (0 auditorías fallidas) en `/es` y `/en` (FCP 0,8 s, LCP 2,3 s, CLS 0).
- Contraste de `muted` (`#A9B5C5`) sobre `glass` + `blur(14px)` medido en todos los fotogramas de `hero.mp4` a 1280 y 1920 px: peor píxel con tarjetas visibles (`2,7–4,08 s`) = **5,84:1** (en `4,08 s`, `foreground` = **11,09:1**); peor píxel en todo el video (`0–4,08 s`) = **4,84:1** (en `0,6 s`). Cumple AA (≥ 4,5:1) en todo momento.

## Por fuera de este plan

- Deslizar con el dedo para cambiar de grupo
- Las flechas animadas de las jugadas
- Cambiar el video por una toma sin los parches de la camiseta
