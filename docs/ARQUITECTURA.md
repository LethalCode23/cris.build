# Arquitectura: cris.build

Next.js, React, TypeScript y Tailwind CSS. Una sola página en español (`/es`) e inglés (`/en`), con un link aparte para el caso de cada proyecto. Se publica en Vercel.

## Carpetas

```
src/
  app/[lang]/        rutas: arman la página y ordenan las secciones
  components/
    hero/            la formación
    projects/        jugadas y caso completo
    resume/          hoja de vida
    layout/          menú, pie, cambio de idioma y de modo
    ui/              botón, título, contenedor, logo
  content/           textos y proyectos, en es y en
  hooks/             animaciones
  lib/               idiomas, modo claro y oscuro, carga y validación del contenido
  constants/         datos personales y enlaces
  styles/            tokens.css y globals.css
docs/
  ARQUITECTURA.md
  planes/
DESIGN.md
```

## Quién hace qué

| Pieza | Hace | No hace |
| :--- | :--- | :--- |
| `app/[lang]/page.tsx` | Pide el contenido y ordena las secciones | Estilos ni animación |
| `lib/getContent.ts` | Carga y valida los textos del idioma | Saber de componentes |
| `components/<sección>/` | Arma su sección con lo que recibe | Buscar datos |
| `hooks/useHeroIntro.ts` | Coordina la entrada completa | Pintar |
| `components/ui/` | Piezas básicas | Saber en qué sección está |

## Reglas

1. El flujo va en una dirección: página, sección, `ui`.
2. Solo las páginas llaman a `getContent`. Lo demás llega por props.
3. Una sección no importa nada de otra. Si dos necesitan lo mismo, pasa a `ui`, `hooks` o `lib`.
4. Todo corre en el servidor. `"use client"` va solo en el componente que envuelve una animación o una interacción.
5. Un hook por animación, con todos sus tiempos adentro.
6. Ningún texto visible se escribe dentro de un componente: sale de `content`.
7. Si a un proyecto le falta un dato o un idioma, el build falla.

## Nombres

| Qué | Cómo |
| :--- | :--- |
| Carpetas | Minúscula: `hero`, `projects` |
| Componentes | PascalCase, sin sufijo: `Button.tsx`, `PlayCard.tsx` |
| Hooks | `useAlgo.ts` |
| Código | En inglés |
| Documentos | En español |