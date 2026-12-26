# Plan: banner v2, según la referencia

## Context

Hoy el banner reparte lo importante: el nombre va en una placa que tapa los brazos, y la frase y los botones quedan fuera de la
primera pantalla. Cristian dejó una referencia a 1600×900 en [`banner-v2-referencia.html`](./banner-v2-referencia.html): todo dentro del
panel, el nombre grande a la izquierda, los datos a la derecha y una cinta de tecnologías abajo. Es solo guía de medidas: su
código no se copia. Objetivo: que en una sola pantalla se vea quién es, qué hace y por dónde seguir.

El plan de Logros queda en espera. De ahí se adelanta **solo el rol "Ingeniero de software"**, porque el banner lo muestra.

Confirmado por Cristian: Figma y Claude Code sí van en la cinta, y las tecnologías llevan su logo en un solo color.

## Estado

| Bloque | Dueño | Estado | Contenido |
|---|---|---|---|
| A | Claude | ✅ 2026-12-26 | Banner quieto |
| B | Claude | ✅ 2026-12-26 | Carrusel, hover y entrada |
| C | Claude | ✅ 2026-12-26, falta la revisión de Cristian | Entrada del nombre, el rol y la frase |

**Cambios en el B, pedidos por Cristian:** la cinta es un carrusel (60 % del ancho, sin caja, 45 s por vuelta, con pausa; en celular,
todo el ancho) y los elementos del banner responden al mouse. El arco se dibuja a los 3 s, no a los 2,1: antes cruzaba la cara.

✅ hecho (con fecha) · ⏳ siguiente · ⬜ pendiente. Detalle de lo hecho → `docs/BITACORA.md`.

## Diseño

- **La pieza fuerte** es el nombre junto a la foto, unidos por el arco: un pase que sale del nombre y llega a los datos. Lo demás
  va quieto. Mismos colores, vidrio y letra de `DESIGN.md`: no se agregan colores.
- **Escritorio (desde 1280 px):** como la referencia. Panel de alto `100svh` menos los márgenes, entre 620 y 900 px.

```
 cris.build      ( Inicio  Proyectos  Hoja de vida  Contacto )    (ES EN) [Descargar CV]
        .-------------------- FOTO --------------------.
       o                                                o
 Cristian                                      ( Perfil  Juego  Fuera )
 Ingeniero de software                         [ Ubicación            ]
 Frase                                         [ Hoy en               ]
 [Ver proyectos] Contacto                      [ Experiencia          ]
              Java  Spring Boot  .NET  Android  Kotlin ...   (pausa)
```

- **Celular y tableta (menos de 1280 px):** la foto llena el panel con la cara libre. Nombre, rol, frase y botones van a la
  izquierda, sobre el fundido oscuro de abajo. Después, fuera del panel: pestañas, datos en `surface` y cinta.
  La referencia no cubre celular; esta es mi propuesta. Entre 1024 y 1279 px el nombre chocaría con los hombros.

### Diferencias con la referencia, y por qué

| Referencia | Se hace | Razón |
|---|---|---|
| La cinta se mueve siempre y solo para con el mouse | Igual, más un botón de pausa | Con teclado o celular no habría forma de pararla (accesibilidad, WCAG 2.2.2) |
| Cuadritos con letras | Logos en un color; letras si no hay logo libre (Java es la dudosa) | Decisión de Cristian |
| Tres datos por pestaña | "Juego" pasa de cuatro a tres: sale "También", porque la cinta ya lo dice | Las pestañas no saltan al cambiar |
| Dato "Posición" | Sale: el rol ya está debajo del nombre | No repetir |
| Colores sueltos en algunos textos | Tokens de `DESIGN.md` | Regla de colores |
| "Descargar CV" arriba, "Descargar PDF" abajo | "Descargar CV" en los dos sitios (en inglés, "Download résumé") | Una acción, un solo nombre |

## Bloque A: banner quieto

- `src/content/{types,es,en}.ts`: rol nuevo; grupos con una lista `stats` (en vez de `left` y `right`) e icono por dato; pestaña
  corta "Fuera" / "Off pitch"; `nav.contact`, `nav.start`, textos de la cinta y `hero.tech`.
- `src/components/hero/Hero.tsx` y `HeroStage.tsx`: distribución nueva. El texto (nombre, rol, frase, botones) se arma en el
  servidor. Se reutilizan `Button`, `TextLink`, `StatTabs` y la lógica de cambio de grupo y de anuncio a lectores de pantalla.
- `HeroVideo.tsx`: sube un poco la foto y agrega el fundido de abajo. Se revisa que no se note el corte con `bg-hero`.
- `StatCard.tsx`: icono a la izquierda con `lucide-react`, que ya está instalado.
- `HeroArc.tsx` (nuevo): dos trazos, uno a cada lado de la cabeza, para que nunca crucen la cara. Solo desde 1280 px.
- `TechStrip.tsx` (nuevo): por ahora quieta. Los logos son trazos SVG guardados en `src/constants/techLogos.ts`, tomados de Simple
  Icons, sin instalar librerías.
- `src/components/layout/{Header,LanguageSwitch}.tsx`: marca, menú en píldora al centro, idioma y botón del CV. En la página del
  caso, la misma distribución sobre `surface`. En celular queda como hoy, porque ya va justo a 360 px (DT-007).
- `npm run cv`, porque el rol sale en los PDF. `docs/PERFIL.md` (local): rol, Figma y Claude Code en "Publicable".

## Bloque B: movimiento

- `src/hooks/useHeroIntro.ts` y `src/styles/globals.css`. Orden: nombre, frase y botones se ven **desde el primer momento**; corre
  el video; se dibuja el arco cuando la persona ya está en su pose; entran las pestañas y los datos; arranca la cinta.
  Total: unos 4 segundos, como hoy.
- Al cambiar de pestaña, los datos entran todos desde la derecha.
- La cinta para con el mouse, con el foco del teclado y con el botón. `TechStrip` pasa a ser componente de cliente.
- Con movimiento reducido: sin video, sin dibujo del arco y la cinta quieta, que se puede deslizar. Sin JavaScript se ve todo.

## Documentos

- Plan nuevo `docs/planes/en-curso/banner-v2.md`, con la referencia a su lado, y el índice al día.
- `DESIGN.md`: nombre sin placa, pestañas en vidrio, arco, cinta y su excepción a "lo demás solo responde a lo que hace la persona".
- `CLAUDE.md`: lista de componentes de cliente y uso de `lucide-react`. Bitácora por bloque.
- `docs/LOGROS.md`: marcar el rol como hecho y quitar la fila "También" del banner.

Lo hago yo completo. Un commit por bloque, con el usuario de git de Cristian, sin `Co-Authored-By` y sin push. Después del A paro
para la revisión de Cristian. El `.gitignore` que está sin commit entra en el A.

## Verificación

- Capturas a 1600×900 al lado de la referencia, y a 360, 375, 768, 1024, 1280×720, 1440 y 1920 px, en los dos idiomas: sin scroll
  horizontal, sin texto cortado, y ni el nombre ni el arco sobre la cara.
- Contraste de los textos sobre la foto y el azul: 4,5 o más (3 en los grandes), también con "Fuera" y "Juego".
- Teclado completo con foco visible, incluidos las pestañas y el botón de pausa. Enlaces y botones de 44 px o más.
- La entrada, revisada con capturas en varios momentos, con movimiento reducido y sin JavaScript.
- La página del caso, con el menú nuevo, en celular y computador.
- Lighthouse en celular, tres veces por versión y el mismo día, contra la versión actual (DT-010): no puede bajar.
- `npm run lint` y `npm run build` sin problemas. Los PDF siguen en una página.
