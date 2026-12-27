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
  [`planes/completados/banner-inicio.md`](./planes/completados/banner-inicio.md). Bloque 0 cerrado con el commit base.

---

## 2026-12-22 — Banner, bloque A (Claude)

- Banner quieto en `/es` y `/en`: panel `bg-hero` con el poster del video, nombre en placa de vidrio, datos del grupo
  Perfil, pestañas visibles (sin comportamiento), frase y "Ver proyectos". Menú de vidrio con cambio de idioma.
- Contenido: `SiteContent.hero` y `SiteContent.nav` en es y en; "Fuera de la cancha" dividido en Deporte y Pasatiempo.
- Degradado ajustado a 62 % y 100 % (medido sobre el poster: coincide con el fondo del video).
- Se borraron los `ui/` viejos; `ui/Button.tsx` nuevo.
- Revisado con capturas a 375, 768, 1280 y 1440 px. Lint y build limpios.
- Deudas nuevas: DT-005 (anclas sin sección), DT-006 (docs desactualizados), DT-007 (menú justo a 375 px).

---

## 2026-12-22 — Banner, bloque B (Antigravity)

- `HeroStage` (`"use client"`, único componente de cliente) con el estado del grupo activo, los tres grupos renderizados
  en el HTML (`hidden` en los inactivos) y anuncio al lector de pantalla con `aria-live="polite"` armado desde `content`.
- `StatTabs` conectado a `HeroStage`: tres `<button>` de 44 px con `aria-pressed` y activo en `brand` con texto oscuro.
- Transición en CSS (`globals.css`): salida lateral en 150 ms y entrada desde cada lado en 350 ms con 60 ms de escalonado;
  cambio inmediato con `prefers-reduced-motion`.
- Alto de la zona de datos reservado debajo de `lg` midiendo el grupo más alto para evitar saltos al pasar a "Fuera de la cancha".
- Verificado: `npm run lint`, `npm run build` y HTML/CSS estático en `/es` y `/en` sin errores.

---

## 2026-12-22 — Banner, bloque C (Claude)

- Entrada con video: `hooks/useHeroIntro.ts` (todos los tiempos), script en `<head>` (`lib/heroIntro.ts`) que fija
  `<html data-intro>` antes de pintar, CSS de la entrada en `globals.css` y `HeroVideo` con `<video>` sin `src` en el HTML.
- Una vez por visita (sessionStorage); con movimiento reducido no se descarga el video; sin JS se ve todo con el poster;
  fallback a los 3 s si el video no corre.
- Probado: capturas sin JS, con movimiento reducido, en plena entrada y al final; DOM en cada caso (video corrido, sin
  descarga, fallback).
- Lighthouse en celular: rendimiento 98 (LCP 2,3 s, CLS 0); accesibilidad 100 en estado final (96 midiendo en plena entrada).

---

## 2026-12-22 — Banner, bloque D (Antigravity)

- Respuesta de vidrio en `StatCard` (`globals.css`): sube 4 px (`translate: 0 -4px`, independiente de `transform` para no
  chocar con las entradas de B y C), aclara el borde y muestra un brillo radial suave de `brand-soft` detrás del texto en 200 ms.
- Coordenadas `--glow-x` y `--glow-y` actualizadas con `pointermove`/`pointerenter` directo en el DOM (sin re-renders y omitido en `touch`).
- Acotado a `@media (hover: hover)`; con `prefers-reduced-motion` se desactivan el movimiento y el brillo y solo cambia el borde.
- Tarjetas normales con cursor por defecto; en "Mejor jugada" el enlace cubre toda la tarjeta (≥ 44 px) y `:has(a:focus-visible)`
  aplica el mismo efecto junto al anillo de foco en `brand`.
- Verificado: `npm run lint` y `npm run build` sin errores.

---

## 2026-12-23 — Banner, bloque E (Antigravity)

- Revisión en 375, 768, 1280 y 1920 px para `/es` y `/en` en las 3 pestañas: sin scroll horizontal, sin textos cortados,
  0 px de salto vertical al cambiar de pestaña y todos los controles interactivos ≥ 44 px (`DT-007` verificado a 375 px:
  entra en una fila sin recortes).
- Teclado completo verificado: orden de foco limpio, enlace de "Mejor jugada" alcanzable solo con la pestaña Juego activa,
  anuncio `aria-live="polite"` al activar con `Enter`/`Space` y anillo de foco `2px` en `brand` instantáneo (`outline-color`
  base en `a, button` en `globals.css` para que `transition-colors` no lo retrase).
- Ajuste de accesibilidad y estilos en `LanguageSwitch.tsx`: separación de `sm:px-4 text-[16px]`, retiro de `lang={target}`
  sobre etiqueta en el idioma actual e inclusión de la sigla visible en `aria-label` (`"ES, View in Spanish"`) para cumplir
  WCAG 2.5.3 (`label-content-name-mismatch`).
- Lighthouse en celular: **98** en rendimiento y **100** en accesibilidad (0 auditorías fallidas) en `/es` y `/en`
  (FCP 0,8 s, LCP 2,3 s, CLS 0).
- Contraste de `muted` (`#A9B5C5`) sobre `glass` + `blur(14px)` medido en todos los fotogramas de `hero.mp4` a 1280 y
  1920 px: mínimo **5,84:1** con tarjetas visibles (`2,7–4,08 s`, fotograma más claro en `4,08 s`; `foreground` **11,09:1**)
  y **4,84:1** en todo el video (`0–4,08 s`), por encima del mínimo AA de 4,5:1.

---

## 2026-12-23 — Docs al día (DT-006)

- `CLAUDE.md` reescrito con la arquitectura real (`app/[lang]`, `getContent`, `styles/tokens.css`, `hooks/`) y reglas
  decididas vigentes (entrada en `<html data-intro>`, poster no se pinta tras el video, `notFound()`). Se quitaron las
  reglas de slugs y de la base visual de SweetNest.
- `README.md` (público) y `docs/README.md` apuntan a los archivos que existen. DT-006 resuelta.

---

## 2026-12-23 — La entrada del banner corre en cada carga

- Decisión de Cristian: se quitó la marca de `sessionStorage` (`lib/heroIntro.ts`, `hooks/useHeroIntro.ts`). Movimiento
  reducido, sin JS y el fallback de 3 s siguen igual.

---

## 2026-12-25 — Banner de inicio cerrado

- Cristian confirmó que todo quedó bien en su revisión. El plan pasa a
  [`planes/completados/banner-inicio.md`](./planes/completados/banner-inicio.md).

---

## 2026-12-25 — Proyectos, bloques 0 y A (Claude)

- Plan [`proyectos.md`](./planes/completados/proyectos.md) en curso. Cristian aprobó la jugada principal, "Mi parte" y "Qué haría
  distinto hoy". La jugada se comparó con el código de `SweetNestApp`. Falta el enlace de la versión publicada (DT-008).
- Contenido en es y en: `mainPlay`, `role` y `next` en cada proyecto, y `projectsSection` con los textos de la sección y del caso.

---

## 2026-12-25 — Proyectos, bloque B (Claude)

- Sección `#proyectos` en el inicio: `Projects`, `FeaturedProject` y `PlayBoard` (SVG de servidor, sin librerías). El menú,
  "Ver proyectos" y "Mejor jugada" ya llegan a la sección. DT-005 sigue abierta solo por `#hoja-de-vida`.
- "Ver la jugada" se agrega en el bloque C, cuando exista la página del caso.
- Verificado en Chrome a 375, 768, 1280 y 1920 px en `/es` y `/en`: sin scroll horizontal ni textos cortados, enlaces de
  44 px y foco visible. Lint y build limpios.

---

## 2026-12-25 — Proyectos, bloque C (Claude)

- Página del caso en `/es/projects/sweetnest` y `/en/projects/sweetnest` (`CaseStudy`, `PlayCard`), con título, descripción y
  `hreflang` propios. "Ver la jugada" ya aparece en el inicio. El menú funciona desde el caso y ES/EN conserva la página.
- `PlayBoard` acepta `className` (idea de Antigravity) y se usa en las dos páginas, cada una con su ancho.
- Corregida la entrada del banner cuando el video arranca después de los 6 s: ya no oculta lo que estaba visible.
- `65ch` daba unas 90 letras por línea en Host Grotesk; los párrafos pasan a `45ch` (`DESIGN.md`). Menú de `/es` a 375 px
  corregido; a 360 px sigue abierto (DT-007).
- Verificado en Chrome a 375, 768, 1280 y 1920 px en los dos idiomas: sin scroll horizontal ni textos cortados, foco visible
  y navegación completa. Lint y build limpios.

---

## 2026-12-25 — Proyectos, bloque D (Antigravity)

- Movimiento de `PlayBoard` al entrar en pantalla (`hooks/usePlayBoard.ts` + `globals.css`), una sola vez por instancia con
  `IntersectionObserver` (`threshold: 0.3`) tanto en el inicio como en la página del caso.
- Secuencia de 1,56 s (≤ 2 s) con `pathLength={100}` y `stroke-dashoffset`: las dos reservas salen casi al mismo tiempo; la
  primera entra a la unidad y dibuja el círculo `success`, mientras la segunda frena en el borde de la unidad bloqueada,
  rebota y marca los dos trazos de la equis `danger`.
- La cancha, la unidad y todos los textos quedan visibles desde el primer momento. Sin JS el SSR entrega la pizarra dibujada,
  y con `prefers-reduced-motion` pasa directo a `done` sin movimiento.
- Verificado: `npm run lint`, `npm run build` y HTML prerenderizado en `/es`, `/en` y `/[lang]/projects/sweetnest` sin errores.

---

## 2026-12-25 — Proyectos, ajuste de D y bloque E (Claude)

- Pizarra: con JS lento se veía dibujada, se borraba y se volvía a dibujar; y si se salía a mitad, se repetía al volver.
  Corregido en `usePlayBoard.ts` y `globals.css`, reutilizando `data-intro`.
- Revisión en Chrome a 375, 768, 1280 y 1920 px en los dos idiomas, inicio y caso: sin scroll horizontal ni textos cortados.
  Teclado completo con foco visible en las dos páginas. Animación una sola vez; sin JS y con movimiento reducido sale dibujada.
- Lighthouse en celular (rendimiento / accesibilidad): `/es` 97/100, `/en` 98/100, caso 100/100 en los dos idiomas. CLS 0.
- El menú entra a 360 px: DT-007 resuelta.

---

## 2026-12-26 — Proyectos cerrado

- Cristian confirmó que todo quedó bien en su revisión y que la animación de la pizarra se queda. El plan pasa a
  [`planes/completados/proyectos.md`](./planes/completados/proyectos.md).
- Siguen abiertas DT-005 (`#hoja-de-vida` no existe) y DT-008 (enlace publicado de SweetNest).

---

## 2026-12-26 — Hoja de vida, bloque A (Claude)

- Plan [`hoja-de-vida.md`](./planes/completados/hoja-de-vida.md) en curso.
- Ajustes de Proyectos: los bordes del video se funden con el fondo, la pizarra del caso queda al lado de los movimientos
  desde `lg` y la tarjeta del inicio muestra solo Java, Spring Boot y React.
- Rol nuevo, "Desarrollador backend y móvil", con el resumen y los datos de Juego. Apellido en los títulos de página.
- Contenido en es y en para lo que sigue: logro en Kikes, estudios, primer trabajo en empresas, hoja de vida y contacto.
  `CONTACT` en `constants/profile.ts` y `formatMonth` en `lib/dates.ts`.
- Verificado en Chrome a 360, 375, 768, 1280 y 1920 px en los dos idiomas: sin scroll horizontal ni textos cortados. Lint y
  build limpios.

---

## 2026-12-26 — Hoja de vida, bloque B (Antigravity)

- Subsección "Trabajo en empresas" (`WorkList`, `WorkItem`) debajo de SweetNest dentro de `#proyectos`, conectada desde
  `app/[lang]/page.tsx` → `Projects` con `content.work` y `content.projectsSection.work`.
- Componentes de servidor sin tarjetas, vidrio, colores de jugada ni pizarra: filas separadas con línea `border`, año encima
  del título en celular y en columna izquierda desde `sm`, etiquetas `Problema` y `Solución` en `<dl>`, y rol junto a las
  tecnologías al cierre. Con la lista vacía no se renderiza nada.
- Verificado: `npm run lint`, `npm run build` y HTML prerenderizado en `/es` y `/en` sin errores.

---

## 2026-12-26 — Hoja de vida, revisión de B y bloque C (Claude)

- "Trabajo en empresas": revisado en Chrome, también con cuatro trabajos de prueba. El título de cada trabajo baja a 20 px
  para que se distinga del de la lista (`DESIGN.md`).
- Sección `#hoja-de-vida` (`Resume`, `ExperienceItem`, `SkillList`): resumen, experiencia, habilidades, estudios e idiomas.
  El menú ya llega desde el inicio y desde el caso.
- `ui/Section` reúne el marco y el título de las secciones del inicio; Proyectos se ve igual.
- El botón del PDF se probó con un archivo temporal. No aparece hasta que `RESUME_PDF` tenga la ruta (bloque E, DT-002).
- Verificado en Chrome a 360, 375, 768, 1280 y 1920 px en los dos idiomas: sin scroll horizontal ni textos cortados. Lint y
  build limpios.

---

## 2026-12-26 — Hoja de vida, bloque D (Antigravity)

- Sección `#contacto` (`layout/Contact.tsx`) y pie de página (`layout/Footer.tsx`) al cierre del inicio y de la página del
  caso. Mientras `CONTACT.email` no esté definido, el botón principal abre LinkedIn; cuando exista, pasa a "Escríbeme"
  (`mailto:`) junto al correo como texto seleccionable.
- Enlace `Contacto` (`TextLink` a `#contacto`) en el banner al lado de "Ver proyectos", con menor peso visual y ≥ 44 px.
- Pie con `Cristian Díaz · 2026`, LinkedIn, GitHub y el código del sitio (`SITE.year` y `SITE.sourceCode` en
  `constants/profile.ts`).
- `ui/Button` y `ui/TextLink` usan `<a>` para URLs externas o `mailto:` y aceptan `externalLabel` para anunciar `(sitio externo)`
  / `(external site)` al lector de pantalla con `sr-only`.
- Verificado: `npm run lint`, `npm run build` y HTML prerenderizado en `/es`, `/en` y `/[lang]/projects/sweetnest` sin errores.

---

## 2026-12-26 — Hoja de vida, bloques E y F (Claude)

- Revisión de D: los enlaces a los repos y al test también avisan que son externos, y en la página del caso el contacto y el
  pie quedan del mismo ancho que el texto.
- PDF en español e inglés (`public/cv/`), por decisión de Cristian los hizo Claude. Los genera `npm run cv`
  (`scripts/generate-cv.mjs`) con los mismos datos de la página: una hoja, una columna y texto seleccionable, sin correo ni
  teléfono. "Descargar PDF" ya aparece.
- Chrome a 360, 375, 768, 1280 y 1920 px en los dos idiomas, inicio y caso: sin scroll horizontal ni textos cortados, y todos
  los enlaces de 44 px o más. Teclado completo con foco visible: 17 de 17 en el inicio y 12 de 12 en el caso.
- Lighthouse en celular (rendimiento / accesibilidad): `/es` 98/100, `/en` 97/100, caso 93/100 en español y 100/100 en
  inglés. CLS 0 en todas.
- Sin correos personales en los archivos ni en los commits. DT-002 y DT-005 resueltas. DT-009 reúne los datos que faltan.

---

## 2026-12-26 — Hoja de vida cerrada

- Cristian confirmó que todo quedó bien en su revisión. El plan pasa a
  [`planes/completados/hoja-de-vida.md`](./planes/completados/hoja-de-vida.md).
- Siguen abiertas DT-004 (favicon e imagen para compartir), DT-008 (enlace publicado de SweetNest) y DT-009 (datos que faltan).

---

## 2026-12-26 — Logros, bloque A (Claude)

- El plan está en `docs/LOGROS.md`, que es local y va en `.gitignore` porque también tiene notas privadas.
- Cada trabajo admite de uno a tres logros (`achievements`), que reemplazan al resumen. Con más de tres, el build falla.
- Logros en los dos trabajos anteriores y cinco trabajos nuevos en la lista, que ahora se llama "Más trabajos".
- Habilidades: PostgreSQL, Slim y seguridad. Estudios: nota del proyecto de grado.
- Los PDF todavía salen con los datos anteriores: se regeneran en el bloque C.

---

## 2026-12-26 — Logros, bloque B (Antigravity)

- `ExperienceItem`: lista de logros con marcador propio alineado al borde izquierdo cuando son dos o tres y párrafo cuando es
  uno; la nota aclaratoria del periodo pasa a 14 px con más aire respecto a la lista.
- `WorkList` y `WorkItem`: "Más trabajos" muestra los tres primeros con relleno vertical más compacto y agrupa el resto dentro
  de un `<details>` de servidor (sin `"use client"`), con `<summary>` de 44 px (`"Ver los demás"` / `"See the rest"` en
  `projectsSection.work.more`), foco visible en `brand` y acceso completo con teclado y sin JavaScript.
- Verificado: `npm run lint`, `npm run build` y HTML prerenderizado en `/es` y `/en` sin errores.

---

## 2026-12-26 — Logros, bloque C (Claude)

- PDF regenerados en español e inglés, cada uno en una página. Para que cupieran salieron el curso de 80 horas, la nota de
  aprendiz y "mi parte" de SweetNest, que siguen en la web, y se ajustaron márgenes y espacios. La letra no cambió.
- Chrome a 360, 375, 768, 1280 y 1920 px en los dos idiomas, con "Ver los demás" cerrado y abierto: sin scroll horizontal ni
  textos cortados. Teclado: 18 de 18 en el inicio y 12 de 12 en el caso; Enter y Espacio abren y cierran la lista.
- Lighthouse en celular: accesibilidad 100 y CLS 0 en las cuatro páginas. Rendimiento 100 en el caso y entre 78 y 97 en el
  inicio. La versión anterior a este plan, medida el mismo día, da entre 82 y 93: no viene de estos cambios (DT-010).

---

## 2026-12-26 — Logros cerrado

- Cristian confirmó que todo quedó bien en su revisión. El plan se queda en `docs/LOGROS.md`, que es local.
- Siguen abiertas DT-004 (favicon e imagen para compartir), DT-008 (enlace publicado de SweetNest), DT-009 (correo y permiso
  para la segunda jugada) y DT-010 (rendimiento variable del inicio).

---

## 2026-12-26 — Banner v2, bloque A (Claude)

- Plan: [`planes/completados/banner-v2.md`](./planes/completados/banner-v2.md), a partir de una maqueta de Cristian.
- Todo queda dentro del panel: nombre sin placa, rol, frase y botones a la izquierda; pestañas y tres datos con icono a la
  derecha; arco entre los dos, y cinta de tecnologías abajo. Debajo de 1280 px los datos y la cinta van después del panel.
- Menú nuevo desde 1280 px, con Inicio, Contacto y "Descargar CV". También en la página del caso.
- El rol pasa a "Ingeniero de software" en la página, los títulos y los PDF.
- `docs/LOGROS*.md` en `.gitignore`. La segunda ronda de logros espera a que se cierre el banner.

---

## 2026-12-26 — Banner v2, bloque B (Claude)

- Las tecnologías van en un carrusel: 45 segundos por vuelta; para con el mouse, con el foco y con su botón. Con movimiento reducido
  o sin JavaScript queda quieto y se desliza a mano.
- Al cambiar de pestaña, una luz recorre el arco del nombre a los datos y el fondo de la pestaña se desliza (`useSlidingIndicator`).
- Hover en menú, idioma, botones, enlaces, datos y tecnologías. Los de `Button` y `TextLink` son de toda la página.
- Entrada de unos 4 segundos: video, arco, pestañas, datos y carrusel. El arco sale a los 3 s porque antes la persona todavía está
  entrando y le cruzaba la cara.

---

## 2026-12-26 — Banner v2, bloque C (Claude)

- En la entrada, el nombre se ve apagado y se enciende de izquierda a derecha al paso de Cristian. Después suben el rol y la frase.
- Los tiempos salen de medir el video y cambian con el ancho: en celular va recortado y él aparece más tarde.
- El menú y los botones siguen visibles desde el primer momento. Con movimiento reducido o sin JavaScript, todo sale encendido.

---

## 2026-12-26 — Más trabajos en tarjetas con logos reales (Antigravity)

- `WorkList` y `WorkItem` pasan de filas con borde divisorio y `<details>` a una grilla de 6 tarjetas visibles (`rounded-card` sobre
  `surface`, 1 columna en celular, 2 en `md` y 3 en `lg`), todas de servidor.
- Cada tarjeta incluye un badge superior con icono de `lucide-react` (`WorkIcon` en `content/{types,es,en}.ts`), periodo en píldora,
  título, empresa, problema, solución, rol alineado al pie y chips con los logos SVG reales de `public/logos/` (preparados con
  variante `-dark` para modo oscuro y listos para `data-theme="light"`).
- A los 20 logos de `public/logos/` se sumaron los faltantes del stack de estos trabajos (`room`, `retrofit`, `genexus`, `slim` y
  `jsf`, con sus variantes `-dark`), validados en `getContent` para romper el build si falta alguno.
- Tokens `--shadow-card`, `--shadow-card-hover` y `--drop-shadow-logo` en `tokens.css`: sombra profunda con luz superior sutil y
  brillo radial de `brand-soft` en hover sin levantar la tarjeta (no tiene enlace).

---

## 2026-12-26 — Cierre del banner v2 (Claude)

- Cristian revisó el bloque C. El plan pasa a [`planes/completados/banner-v2.md`](./planes/completados/banner-v2.md).
- Empieza [`planes/completados/modo-claro.md`](./planes/completados/modo-claro.md): logos reales en el carrusel y modo claro.

---

## 2026-12-26 — Modo claro, bloque A: carrusel con logos reales (Claude)

- El carrusel muestra el logo real de cada tecnología, de 36 px, sin caja ni borde. Entran SQL Server, MySQL y PHP: son 18.
- Salen los trazos de `techLogos.ts`: el carrusel y las tarjetas de "Más trabajos" usan la misma lista de rutas y el mismo `ui/TechLogo.tsx`.
- Los logos cargan con prioridad baja para no competir con la foto del banner.
- Revisado con capturas a 360, 768 y 1440 px. Build y lint limpios.

---

## 2026-12-26 — Modo claro, bloque B (Claude)

- Modo claro en tonos pastel, con su propio video y poster. La primera visita abre en el modo del equipo; el botón de sol y luna lo
  cambia y se recuerda. Va en el menú desde 768 px y en el pie por debajo. Sin JavaScript queda el oscuro.
- El modo vive en `<html data-theme>` (`lib/theme.ts`) y el claro solo cambia los valores de `tokens.css`.
- Revisado en 56 combinaciones (dos páginas, dos modos, dos idiomas y siete tamaños): sin scroll horizontal, textos con contraste de 4,5
  o más y el nombre de 5,7 o más. Solo se descargan el video y el poster del modo activo.
- Lighthouse en celular, cinco corridas en modo oscuro: puntaje 89 antes y 90 después, LCP 2.991 y 2.986 ms (medianas).
- Deuda nueva: DT-011 (el carrusel se detiene al cambiar de idioma).
