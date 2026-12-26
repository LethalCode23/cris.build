# Plan — Rol, trabajos, hoja de vida y contacto

Contexto: el menú apunta a `#hoja-de-vida`, que no existe (DT-005), y la página no tiene ninguna forma de escribirme.
Además, la página habla solo de backend y de un proyecto. Este plan ajusta el rol, muestra el trabajo hecho en empresas y
cierra la versión 1.

Referencias: [`DESIGN.md`](../../../DESIGN.md) y [`ARQUITECTURA.md`](../../ARQUITECTURA.md).

## Estado

| Bloque | Dueño | Estado | Contenido |
|---|---|---|---|
| 0 | Cristian | ✅ 2026-12-26 | Datos. Los que faltan pasaron a DT-009 |
| A | Claude | ✅ 2026-12-26 | Ajustes de Proyectos, rol nuevo, contenido y tipos |
| B | Antigravity | ✅ 2026-12-26 | "Trabajo en empresas", dentro de Proyectos |
| C | Claude | ✅ 2026-12-26 | Sección de hoja de vida |
| D | Antigravity | ✅ 2026-12-26 | Contacto y pie de página |
| E | Claude | ✅ 2026-12-26 | PDF en español e inglés |
| F | Claude | ✅ 2026-12-26 | Revisión en celular, teclado y velocidad |

✅ hecho (con fecha) · ⏳ siguiente · ⬜ pendiente. Detalle de lo hecho → `docs/BITACORA.md`.

Rigen las mismas "Reglas para Claude y Antigravity" de `banner-inicio.md`: un bloque a la vez, un commit por bloque
y revisión visual de Cristian antes del siguiente.

## Reglas para los trabajos en empresas

1. Se cuenta la solución en palabras. **Nunca código, capturas, nombres internos, clientes ni cifras de la empresa.**
2. Los resúmenes técnicos de esos trabajos no se guardan en este repositorio, que es público. Van en `docs/PERFIL.md`,
   que no se sube.
3. No se dice "en producción" ni "en uso" hasta que Cristian lo confirme con fecha.
4. Un trabajo aparece en la página solo cuando tenga nombre, problema, solución y mi parte. Si falta algo, no se muestra.

## Decisiones

- **Rol:** "Desarrollador backend y móvil" / "Backend & mobile engineer".
- **SweetNest sigue siendo el proyecto destacado:** es el único con código público que cualquiera puede revisar.
- **Los trabajos en empresas van debajo, en lista corta,** sin página propia y sin botón. El más reciente, primero.
- **Hoja de vida sin animación.** Es la parte que se lee rápido.
- **Los logros van antes que las funciones.** Un trabajo sin logro muestra su resumen.
- **Sin barras ni porcentajes de habilidades,** y sin formulario de contacto.
- **Contacto no entra al menú:** a 360 px no cabe un enlace más (DT-007). Va en el banner y al final.
- **Nada de teléfono, dirección ni cédula,** tampoco en el PDF.
- **El ancla es `#hoja-de-vida`** en los dos idiomas.

---

## Bloque 0 (Cristian): datos

Se escriben en `docs/PERFIL.md` y de ahí pasan a `src/content/`.

- [x] Nombre: Cristian Díaz, con tilde
- [x] LinkedIn
- [x] Estudios e inglés
- [x] Logro y trabajo reciente: autoventa y entregas
Lo que sigue sin marcar pasó a DT-009:

- [ ] Correo público, nuevo y profesional
- [ ] **Proyecto avícola:** empresa, qué problema resolvía, qué construí, mi parte y tecnologías
- [ ] **PQRS (Uniciencia):** qué problema resolvía, qué construí, mi parte y tecnologías
- [ ] **Inventarios (Uniciencia):** qué problema resolvía, qué construí, mi parte y tecnologías
- [ ] Un logro en Somic y uno en Uniciencia. Pueden salir de los tres anteriores
- [ ] Permiso para contar como jugada completa el trabajo sin conexión (ver "Por fuera de este plan")

## Bloque A (Claude): ajustes, rol y contenido

Archivos: `src/components/hero/HeroVideo.tsx`, `src/components/projects/{CaseStudy,FeaturedProject}.tsx`,
`src/content/{types,es,en}.ts`, `src/content/projects/sweetnest.ts`, `src/constants/profile.ts`, `src/lib/dates.ts`,
`src/app/[lang]/layout.tsx` y `src/app/[lang]/projects/[slug]/page.tsx` (títulos).

**Pendientes de Proyectos** (commit aparte; `proyectos.md` ya se cerró el 2026-12-26):

- [x] `lg:mask-x-from-90% lg:mask-x-to-100%` en el `div` con `data-hero-media`, para quitar la franja de los bordes
- [x] `HERO_MEDIA` y su comentario a 1920×1080
- [x] En el caso, desde `lg`: pizarra a la izquierda y Movimientos, Resultado y Prueba a la derecha
- [x] En la tarjeta del inicio, solo Java, Spring Boot y React. La lista completa sigue en el caso

**Rol y textos:**

| Dónde | Español | English |
|---|---|---|
| Rol | Desarrollador backend y móvil | Backend & mobile engineer |
| Juego → Fuertes | Java, .NET y Android | Java, .NET and Android |
| Juego → También | APIs, sincronización y nube | APIs, data sync and cloud |

- [x] Resumen:
  - **ES:** Ingeniero de sistemas con 5 años de experiencia en software empresarial. Construyo APIs con Java y .NET, y módulos nativos de Android que siguen funcionando sin internet. Hoy trabajo en sistemas transaccionales y de logística.
  - **EN:** Systems engineer with 5 years of experience in enterprise software. I build APIs with Java and .NET, and native Android modules that keep working offline. Today I work on transactional and logistics systems.
- [x] Logro en Incubadora Santander (Kikes):
  - **ES:** Construí solo los módulos de autoventa y entregas de una app nativa de Android. Permiten vender y entregar sin internet, y envían los datos cuando vuelve la señal, sin duplicarlos.
  - **EN:** I single-handedly built the van sales and delivery modules of a native Android app. They let people sell and deliver offline, and send the data once the connection is back, without duplicates.
- [x] Estudios:

| Español | English | Institución | Periodo |
|---|---|---|---|
| Ingeniero de Sistemas | Systems Engineer (bachelor's degree) | UNICIENCIA, Bucaramanga | 2022 – 2025 |
| Professional Developer | Professional Developer | Digital House | 2026 |
| Tecnólogo en Análisis y Desarrollo de Sistemas de Información | Associate-level degree in Information Systems Analysis and Development | SENA | 2020 – 2022 |
| Desarrollo de aplicaciones móviles con Android y Java, 80 horas | Mobile app development with Android and Java, 80 hours | SENA | |

- [x] Inglés: "B1, en curso en la UIS" / "B1, currently studying at UIS"
- [x] El banner sigue diciendo "Cristian". El apellido va en el título de la página, la hoja de vida y el pie

**Tipos:**

```ts
type Experience = { /* lo que ya tiene */ achievement?: string };
type Education = { title: string; institution?: string; period?: string };
type WorkItem = {
  id: string;
  title: string;
  company: string;
  period: string;
  problem: string;
  solution: string;
  role: string;
  stack: string[]; // máximo cuatro
};
// SiteContent.work: WorkItem[], SiteContent.resumeSection y SiteContent.contact
```

- [x] `CONTACT` en `profile.ts`: `email?`, `linkedin` (https://www.linkedin.com/in/cristian-diaz-92077a194) y `github` (https://github.com/LethalCode23)
- [x] `formatMonth(value, locale)` con `Intl.DateTimeFormat`, para armar "jul 2026 – hoy" y "Jul 2026 – present"
- [x] Los cargos también se traducen al inglés

**Listo cuando:** el build pasa, el rol nuevo no se corta en el banner a 360 px y ningún campo vacío llega a la página.

Notas de cierre:
- `formatMonth` reemplaza a `formatPeriod`: cada fecha va en su propio `<time>` y "hoy" sale de `resumeSection.present`.
- La tarjeta del inicio usa `mainStack`, un campo nuevo de cada proyecto. El caso sigue con la lista completa.
- **Para B:** el primer trabajo ya está en `content.work` y los títulos en `projectsSection.work`. `getContent` rechaza una
  lista vacía: si algún día no hay trabajos, hay que permitirlo ahí.
- **Para D:** los datos están en `CONTACT` y los textos en `contact`, con el aviso de enlace externo.
- **Por revisar (Cristian):** los textos en inglés que no estaban en el plan: "Work for companies" y "Private code: I explain
  the solution, not the company's details."

## Bloque B (Antigravity): trabajo en empresas

Archivos: `src/components/projects/{WorkList,WorkItem}.tsx` y `src/components/projects/Projects.tsx`.

```
Trabajo en empresas
Código privado: cuento la solución, no los detalles de la empresa.
──────────────────────────────────────────────────────────
2026     Autoventa y entregas sin internet
         Incubadora Santander (Kikes)
         Problema     En ruta no siempre hay señal...
         Solución     Todo se guarda primero en el celular...
         Lo hice solo.  Java, Android, Room, Retrofit
──────────────────────────────────────────────────────────
```

Primer trabajo, listo para publicar:

| | Español | English |
|---|---|---|
| Título | Autoventa y entregas sin internet | Van sales and deliveries, offline |
| Problema | En ruta no siempre hay señal, y la venta no puede esperar. | On the road there isn't always a signal, and a sale can't wait. |
| Solución | Todo se guarda primero en el celular y se envía cuando vuelve la señal. Cada registro lleva un identificador único, así que el servidor no lo duplica si llega dos veces. | Everything is saved on the phone first and sent once the signal is back. Each record carries a unique ID, so the server doesn't duplicate it if it arrives twice. |
| Mi parte | Lo hice solo. | I built it on my own. |
| Tecnologías | Java, Android, Room, Retrofit | Java, Android, Room, Retrofit |

- [x] `<h3>` "Trabajo en empresas" debajo de SweetNest, en la misma sección `#proyectos`
- [x] Filas separadas con una línea, sin tarjetas ni vidrio. En celular, el año encima del título
- [x] Sin rojo, verde ni pizarra: esos son de las jugadas
- [x] Funciona igual con un trabajo que con cuatro: PQRS, inventarios y avícola entran después sin tocar el componente
- [x] Con la lista vacía, no aparece ni el título

**Listo cuando:** se entiende que el código es privado y qué resolví, sin leer dos veces.

Notas de cierre:
- **Archivo fuera de la lista:** `src/app/[lang]/page.tsx` (pasa `content.work` por props a `Projects`, según la regla 2 de `docs/ARQUITECTURA.md`).
- `WorkList` y `WorkItem` son componentes de servidor puros. Con `items.length === 0`, `WorkList` devuelve `null` y no pinta ni el `<h3>` ni los bordes.
- En celular (`< 640 px`) el periodo va encima del título y las etiquetas `Problema` / `Solución` encima de su texto; desde `sm` pasan a columnas alineadas, con `max-w-[45ch]` en los párrafos.

## Bloque C (Claude): hoja de vida

Archivos: `src/components/resume/{Resume,ExperienceItem,SkillList}.tsx`, `src/app/[lang]/page.tsx`.

```
Hoja de vida                              [ Descargar PDF ]

Resumen en dos o tres líneas

jul 2026 – hoy        Desarrollador Backend & Mobile Enterprise
                      Incubadora Santander (Kikes)
                      Logro o resumen
                      Java, Android, .NET, SQL Server, Google Cloud
──────────────────────────────────────────────────────────
oct 2024 – jul 2026   Desarrollador de Software / Consultor Técnico
                      ...
──────────────────────────────────────────────────────────
Habilidades                        Estudios
Backend        Java, .NET ...      Ingeniero de Sistemas
Móvil          Android ...         ...
Bases de datos SQL Server ...      Idiomas
```

- [x] `<section id="hoja-de-vida">` con `<h2>` y el mismo `scroll-margin` de Proyectos
- [x] Experiencia en `<ol>`, con las fechas en `<time>`
- [x] Máximo cinco tecnologías por trabajo
- [x] Habilidades en este orden: Backend, Móvil, Bases de datos, Arquitectura, Nube y versiones, Frontend
- [x] "Descargar PDF" aparece solo cuando exista el archivo del idioma

**Listo cuando:** en 20 segundos se sabe dónde trabajo, desde cuándo y con qué.

Notas de cierre:
- **Archivos fuera de la lista:** `ui/Section.tsx` (marco y título de las secciones del inicio), `Projects`, `ui/Button.tsx`
  (opción `download`), `constants/profile.ts`, `content/{types,es,en}.ts` y `WorkItem` (tamaño del título).
- **Para D:** el contacto va después de `<Resume>` en `page.tsx`.
- **Para E:** además de subir los PDF a `public/cv/`, hay que poner su ruta en `RESUME_PDF` (`constants/profile.ts`). Con eso
  aparece el botón.

## Bloque D (Antigravity): contacto y pie

Archivos: `src/components/layout/{Contact,Footer}.tsx`, `src/components/hero/Hero.tsx`, `src/app/[lang]/page.tsx`,
`src/app/[lang]/projects/[slug]/page.tsx`.

- **ES:** ¿Tienes un sistema o una app por construir? Hablemos.
- **EN:** Got a system or an app to build? Let's talk.

- [x] Mientras no haya correo, el botón principal es LinkedIn. Con correo, "Escríbeme" (`mailto:`) y el correo como texto
- [x] Enlace de contacto en el banner, al lado de "Ver proyectos" y con menos peso
- [x] El contacto también cierra la página del caso: a un reclutador le puede llegar solo ese link
- [x] Pie con Cristian Díaz, el año, LinkedIn, GitHub y el código de esta página
- [x] Los links externos avisan que lo son al lector de pantalla

**Listo cuando:** desde cualquier página se me puede escribir en dos toques.

Notas de cierre:
- **Archivos fuera de la lista:** `src/constants/profile.ts` (`SITE.year` y `SITE.sourceCode`, para mantener los datos fijos fuera de los componentes y evitar `new Date()` en tiempo de render con Cache Components) y `src/components/ui/{Button,TextLink}.tsx` (`<a>` para enlaces externos o `mailto:` y `externalLabel` opcional con `<span className="sr-only">`, siguiendo la regla 3 de `docs/ARQUITECTURA.md`).
- El ancla es `#contacto` en los dos idiomas, tanto en el inicio como en el caso.
- **Para F:** `Button` y `TextLink` ya soportan `externalLabel`; si se quiere extender el aviso de sitio externo a los repos y al test de SweetNest, basta con pasarles `content.contact.external`.

## Bloque E (Claude): PDF

- [x] `public/cv/cristian-diaz-es.pdf` y `public/cv/cristian-diaz-en.pdf` (DT-002)
- [x] Una página, con texto que se pueda seleccionar, para que lo lean los filtros automáticos
- [x] Los mismos datos y fechas que la página y LinkedIn

Notas de cierre:
- Lo hizo Claude por decisión de Cristian. Los genera `npm run cv`: si cambia un dato, se corre de nuevo.
- Lleva las mismas cinco tecnologías por trabajo que la página. La sección de habilidades cubre el resto.

## Bloque F (Claude): revisión

- [x] 360, 375, 768, 1280 y 1920 px, en los dos idiomas
- [x] Teclado completo y foco visible
- [x] Los PDF se descargan desde el botón. **Cristian:** abrirlos en un celular real
- [x] Lighthouse en celular: 90 o más en rendimiento y 100 en accesibilidad, en el inicio y en el caso
- [x] Ningún nombre interno, cifra ni captura de las empresas en el código ni en los documentos
- [x] DT-005 y DT-002 a "Resueltas"
- [x] **Cristian:** revisión visual de la página y lectura de los dos PDF (2026-12-26). Quedó bien

Notas de cierre:
- Lighthouse en celular (rendimiento / accesibilidad): `/es` 98/100, `/en` 97/100, caso 93/100 y 100/100.
- Lo que falta del bloque 0 pasó a DT-009.

## Por fuera de este plan

- **Segunda jugada, "La venta no espera la señal":** página completa con pizarra. Espera el permiso de la empresa.
- Favicon e imagen para compartir (DT-004)
- Dominio `cris.build`