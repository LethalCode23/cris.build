# Plan: logos reales y modo claro

Dos ajustes pedidos por Cristian: el carrusel usa el logo real de cada tecnología, sin cuadro ni borde, y la página suma un modo
claro en tonos pastel. El modo oscuro queda igual.

Los dos ya se probaron en una copia del repo (sobre `7267fd3`): compilan y pasan el lint. El código está en
`modo-claro-referencia.patch` (borrado al cerrar). Es una **referencia**: tiene rutas sueltas que se deben ordenar
(ver Bloque B) y no trae el botón de cambio. El `.patch` no se sube: se borra al cerrar el plan.

## Estado

| Bloque | Estado | Contenido |
|---|---|---|
| A | ✅ 2026-12-26, revisado por Cristian | Carrusel con logos reales |
| B | ✅ 2026-12-26 | Modo claro |

✅ hecho (con fecha) · ⏳ siguiente · ⬜ pendiente. Detalle de lo hecho → `docs/BITACORA.md`.

Un commit por bloque, sin `Co-Authored-By` y sin push. Después del A se para para la revisión de Cristian.
Antes de empezar, cerrar `banner-v2.md` si Cristian ya revisó su Bloque C.

---

## Bloque A: carrusel con logos reales

- [x] Copiar los 20 archivos a `public/logos/` (ya vienen en la carpeta entregada).
- [x] `src/constants/techLogos.ts`: cada tecnología lleva `name`, `logo` (ruta del SVG) y `logoDark` opcional. Fuera los trazos.
- [x] Entran SQL Server, MySQL y PHP. Orden: Java, Spring Boot, .NET, Android, Kotlin, React, Node.js, SQL Server, PostgreSQL,
      MySQL, PHP, Laravel, Docker, Google Cloud, GitLab, Ubuntu, Figma, Claude Code.
- [x] `TechStrip.tsx`: el logo es un `<img>` de 36 px con `alt=""` (el nombre va al lado), **sin caja, fondo ni borde**, con sombra
      suave. Se quita el cambio a azul al pasar el mouse. Se quedan el levantado, la pausa y los 45 s por vuelta.
- [x] Java y MySQL usan su versión `-dark` en el modo oscuro: su azul original no se ve sobre el fondo.
- [x] Actualizar el tipo de `tech` en `Hero.tsx`.
- [x] `npm run build` + `npm run lint` OK y revisión visual.

**Cómo quedó:** las rutas viven una sola vez, en `TECH_LOGO_FILES`, que también usan las tarjetas de "Más trabajos". El logo se pinta con
`components/ui/TechLogo.tsx`. La variante `light` de Tailwind se adelantó a este bloque porque `TechLogo` la usa.

Origen de los logos: Devicon 2.18 (MIT). El de .NET se armó con el trazo de Simple Icons (CC0) sobre su morado, porque el de
Devicon dice "Core". Son marcas de sus dueños: solo se cambió el tono de Java y MySQL para el modo oscuro.

## Bloque B: modo claro

### Colores

Los tokens viven en `src/styles/tokens.css`. El modo claro solo cambia sus valores con `[data-theme="light"]`, así casi ningún
componente se toca. Tokens nuevos: `fill`, `on-fill`, `chip-1` a `chip-3`, `on-chip`, `hero-from`, `hero-via`, `hero-to` y
`hero-line`. En oscuro valen lo mismo que hoy.

| Token | Claro | Uso |
|---|---|---|
| `background` | `#F6F7FD` | Fondo de la página |
| `surface` | `#FFFFFF` | Tarjetas |
| `border` | `#D8DCEC` | Bordes y divisiones |
| `foreground` | `#151A2E` | Texto y botón principal |
| `muted` | `#444C68` | Texto secundario |
| `brand` | `#5546C8` | Foco y trazos de la jugada |
| `brand-soft` | `#4A3DB5` | Enlaces |
| `fill` / `on-fill` | `#C9B8FF` / `#151A2E` | Pestaña activa |
| `chip-1`, `chip-2`, `chip-3` | `#A9D8FF`, `#A8E6C9`, `#FFC9A8` | Cuadro del icono de cada dato |
| `hero-from`, `hero-via`, `hero-to` | `#BFCBFF`, `#E3DCFB`, `#F6F7FD` | Degradado (62 % y 100 %) |
| `hero-line` | `#FFFFFF` | Arco |
| `success` / `danger` | `#1B7F4B` / `#C9303A` | Jugadas, siempre con ○ y ✕ |
| `glass` / `glass-border` | blanco 72 % / `#151A2E` 10 % | Vidrio |

**Regla:** un pastel nunca es color de texto ni de trazo. Es fondo, con `#151A2E` encima.

### Tareas

- [x] `tokens.css` y `globals.css`: valores de la tabla, variante `light` y `color-scheme: light`.
- [x] `StatTabs.tsx`, `StatCard.tsx` y `HeroArc.tsx`: usar los tokens nuevos.
- [x] Copiar `hero-light.mp4` y `hero-poster-light.webp` a `public/hero/`. Miden y duran lo mismo que los oscuros, así que
      los tiempos de la entrada no cambian.
- [x] `HERO_MEDIA` (`constants/profile.ts`) guarda las dos versiones. En el `.patch` las rutas están sueltas: pasarlas aquí.
- [x] `HeroVideo.tsx`: dos posters, uno por modo, el otro con `display: none`. Van **sin `preload`**, para que solo se descargue el que
      se ve. El fundido de abajo es distinto en claro, con sus medidas en el `.patch`: el del oscuro borraba los brazos y dejaba la
      camiseta gris en celular.
- [x] `useHeroIntro.ts`: elegir el video según `data-theme`.
- [x] Script del `<head>` (`lib/heroIntro.ts`): poner `data-theme` antes de pintar, para que no haya destello. Orden: lo guardado en
      `localStorage`, y si no hay nada, el modo del equipo. Sin JavaScript queda el oscuro. Validar que lo guardado sea `light` o
      `dark`. El tema no es parte de la entrada: conviene un archivo propio, `lib/theme.ts`.
- [x] `components/layout/ThemeSwitch.tsx` (nuevo, de cliente): botón de sol y luna de `lucide-react`, de 44 px, junto a ES/EN.
  - Textos en `content/{es,en}.ts`: "Cambiar a modo claro" / "Cambiar a modo oscuro", "Switch to light mode" / "Switch to dark mode".
  - Al cambiar: guarda en `localStorage` (con `try/catch`), cambia `data-theme`, pasa `data-intro` a `done` y quita `data-video` de
    `[data-hero-media]`. Así aparece el poster del modo nuevo, que es el mismo fotograma, y no se ve un salto.
  - **Debajo de `md` va en el pie de página.** El menú de celular ya entra justo a 360 px (DT-007).
- [x] El PDF de la hoja de vida no cambia.
- [x] `DESIGN.md`: ya no es "solo oscuro". Agregar la tabla y la regla de los pasteles. `CLAUDE.md`: `ThemeSwitch` en la lista de
      componentes de cliente.

### Verificación

- [x] Inicio y caso en los dos modos y los dos idiomas, a 360, 390, 768, 1024, 1280×720, 1440 y 1920 px, sin scroll horizontal.
- [x] Contraste de 4,5 o más en los textos y 3 en el nombre. En la prueba, el punto más justo fue el nombre a 768 px: 4,5.
- [x] Recargar y cambiar de idioma conserva el modo, sin destello.
- [x] Cambiar de modo durante la entrada, después de ella y con movimiento reducido.
- [x] En la pestaña Red, solo se descarga el video y el poster del modo activo.
- [x] Lighthouse en celular, contra la versión actual (DT-010): el poster ya no lleva `preload`, así que revisar el LCP.
- [x] `npm run build` + `npm run lint` OK.

### Diferencias con lo planeado

- El fundido claro entre 768 y 1279 px empieza antes (48 %, no 54 %): el nombre tocaba la camiseta y el contraste daba 2,56. Ahora, 6,93.
- A 768 px el menú se apretó un poco: con el botón nuevo, "Descargar CV" se partía en dos líneas.
- El botón espera el poster del otro modo (máximo 300 ms) antes de cambiar, para que el banner no quede un momento sin foto.
- Las sombras de las tarjetas y los logos también tienen versión clara.

## Decisiones

- El oscuro se queda en azul. La paleta naranja se probó y queda para después.
- La primera visita abre según el modo del equipo de cada persona.
- TrueNAS no entra al carrusel: no hay logo en las colecciones usadas.
