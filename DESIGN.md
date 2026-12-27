# Diseño: cris.build

Fuente de verdad de lo visual. Si algo cambia aquí, cambia también en `src/styles/tokens.css`.

## Personalidad

Interfaz suave con efecto vidrio: un degradado (azul en el modo oscuro, pastel en el claro), paneles semitransparentes, bordes finos y esquinas redondeadas.
Lo propio son las líneas de cancha, la entrada tipo formación y los proyectos contados como jugadas.

Dos modos, claro y oscuro. La primera visita abre en el del equipo de cada persona; el botón de sol y luna lo cambia y se recuerda.

## Colores

| Token | Oscuro | Claro | Uso |
| :--- | :--- | :--- | :--- |
| `background` | `#05070B` | `#F6F7FD` | Fondo de la página |
| `surface` | `#121824` | `#FFFFFF` | Paneles sobre el fondo |
| `border` | `#2A3240` | `#D8DCEC` | Bordes de los paneles |
| `foreground` | `#F2F5F8` | `#151A2E` | Texto y botón principal |
| `muted` | `#A9B5C5` | `#444C68` | Texto secundario |
| `brand` | `#3D7BFF` | `#5546C8` | Color de marca, foco del teclado, flechas de las jugadas |
| `brand-soft` | `#7BA6FF` | `#4A3DB5` | Links y hover |
| `fill` / `on-fill` | `#3D7BFF` / `#05070B` | `#C9B8FF` / `#151A2E` | Pestaña activa e iconos al pasar el mouse |
| `chip-1`, `chip-2`, `chip-3` | `foreground` al 8 % | `#A9D8FF`, `#A8E6C9`, `#FFC9A8` | Cuadro del icono de cada dato |
| `on-chip` | `#7BA6FF` | `#151A2E` | Icono sobre ese cuadro |
| `hero-from`, `hero-via`, `hero-to` | `#3D7BFF`, `#1B48B8`, `#081226` | `#BFCBFF`, `#E3DCFB`, `#F6F7FD` | Solo para el degradado |
| `hero-line` | `#F2F5F8` | `#FFFFFF` | Arco del banner |
| `success` | `#2FBF71` | `#1B7F4B` | Resultado |
| `danger` | `#FF5A5A` | `#C9303A` | Problema o lo descartado |
| `glass`, `glass-border` | Semitransparentes | Blanco 72 %, `#151A2E` 10 % | Efecto vidrio |

### Reglas

1. El verde y el rojo solo aparecen dentro de las jugadas, y siempre con forma: círculo y equis.
2. No poner texto pequeño blanco sobre `brand`: el contraste es 3,5 y el mínimo es 4,5. Sobre ese azul va texto oscuro. (Modo oscuro.)
3. Sobre vidrio solo van `foreground` y `muted`.
4. No usar colores por fuera de esta tabla. Los de Tailwind quedan desactivados.
5. Un pastel nunca es color de texto ni de trazo. Es fondo, con `#151A2E` encima. La excepción es el arco blanco (`hero-line`), que es adorno.
6. Un componente no pregunta por el modo: usa el token. La variante `light:` es solo para lo que un token no resuelve (dos imágenes, el fundido del banner).

## Degradado

Uno solo en toda la página: `bg-hero`, detrás de la foto. No va en textos, botones ni tarjetas.
Abajo, el panel del banner se funde con `background`: ahí van el texto y la cinta.
Sus cortes (`hero-from` 0 %, `hero-via` 62 %, `hero-to` 100 %) son los del fondo del video: el video ocupa el alto del panel, sube con el degradado un 5.8 % y, desde `lg`, sus bordes se funden con una máscara para que no se note el corte.

En claro el fundido de abajo empieza más tarde: el del oscuro borra los brazos y deja gris la camiseta en celular.

## Vidrio

Clase `glass`. Solo en lo que flota sobre otra cosa: el menú, el cambio de idioma, las pestañas y los datos del banner. Sobre fondo liso se usa `surface`: debajo de `xl` (1280 px) las pestañas y los datos van fuera del panel y pasan a `surface`, igual que el menú en la página de un caso.

## Banner

- El nombre va directo sobre la foto, sin placa. Desde `xl` ocupa el espacio entre el borde y el hombro; por debajo va sobre el fundido.
- **El arco es un pase:** sale del nombre y llega a los datos. Nunca cruza la cara. Solo desde `xl`.
- Iconos de línea (`lucide-react`): en los datos (`on-chip`), en los badges de "Más trabajos", en "Descargar CV", en el botón de modo y en la pausa del carrusel.
- **Carrusel de tecnologías:** 60 % del panel y centrado; debajo de `xl`, de borde a borde de la pantalla. Sin caja, con los lados
  desvanecidos. 45 segundos por vuelta.
- Logos de tecnologías reales, con los colores de cada marca, sin caja ni borde y con `drop-shadow-logo`. En el carrusel miden 36 px. Los que no
  se ven sobre el fondo oscuro (Java, MySQL) usan su versión `-dark`.

## Tipografía

**Host Grotesk**, una sola familia para todo.

| Uso | Tamaño | Grosor | Interlineado | Espaciado |
| :--- | :--- | :--- | :--- | :--- |
| Nombre (`text-name`) | 72 a 150 px | 600 | 0.9 | -0.055em |
| Título de sección | 32 a 48 px | 600 | 1.1 | -0.035em |
| Título de proyecto | 24 a 28 px | 600 | 1.2 | -0.02em |
| Título de una fila (trabajo o cargo) | 20 px | 600 | 1.3 | -0.01em |
| Texto | 17 px | 400 | 1.6 | 0 |
| Datos y botones | 16 a 18 px | 600 | 1.3 | 0 |
| Etiqueta de un dato | 14 px | 400 | 1.4 | 0 |
| Rol en el banner | 22 a 26 px | 600 | 1.3 | -0.01em |
| Frase principal | 18 a 20 px | 400 | 1.45 | 0 |

- Mayúscula solo al inicio, sin textos completos en mayúsculas.
- Los párrafos no pasan de 65 caracteres por línea. En Host Grotesk eso es `max-w-[45ch]`: `ch` mide el cero, que es más ancho que la letra promedio.

## Formas

| Elemento | Esquinas |
| :--- | :--- |
| Panel grande | `rounded-panel`, 28 px |
| Tarjeta | `rounded-card`, 20 px |
| Botón y menú | `rounded-full` |

Bordes de 1 px. Botones y links de mínimo 44 px de alto.
Las tarjetas de "Más trabajos" van en grilla (hasta 3 columnas en `lg`) sobre `surface`, con sombra profunda (`--shadow-card`), luz superior sutil, badge con icono de línea arriba y píldoras con los logos reales de `public/logos/` abajo; al pasar el mouse iluminan el borde, el icono y un brillo suave de `brand-soft` sin levantarse.

## Animación

- Una pieza fuerte: la entrada del inicio, unos 4 segundos (lo que dura el video), en cada carga de la página.
- Orden: cancha, foto, nombre, rol, frase, arco, pestañas, datos uno por uno, carrusel. El arco espera a que la persona esté en su lugar, para no cruzarle la cara. El nombre se ve apagado desde el primer momento y se enciende cuando la persona pasa por delante. El menú y los botones no se animan.
- Tiempos en `src/hooks/useHeroIntro.ts`; cuentan desde que el video empieza a correr.
- **El carrusel es lo único que se mueve solo.** Para con el mouse, con el foco y con su botón de pausa. Nada más se suma a esta lista.
- Lo demás solo responde a lo que hace la persona, en 150 a 250 ms, y con el teclado igual que con el mouse:
  - El pase es el gesto fuerte: al cambiar de pestaña, una luz recorre el arco (600 ms).
  - Solo se levanta lo que lleva a algo. Un dato sin enlace enciende el borde y el icono, pero no se mueve.
  - Los botones se hunden un poco al oprimir. Los enlaces de texto engrosan y separan el subrayado.
  - El nombre y la foto no reaccionan: no se pueden oprimir.
- Con `prefers-reduced-motion`, todo aparece en su lugar, sin moverse.

## Código

`src/styles/tokens.css`:

```css
@theme {
  --color-*: initial;
  --color-background: #05070b;
  --color-surface: #121824;
  --color-border: #2a3240;
  --color-foreground: #f2f5f8;
  --color-muted: #a9b5c5;
  --color-brand: #3d7bff;
  --color-brand-soft: #7ba6ff;
  --color-success: #2fbf71;
  --color-danger: #ff5a5a;
  --color-fill: #3d7bff;
  --color-on-fill: #05070b;
  --color-chip-1: rgb(242 245 248 / 0.08);
  --color-chip-2: rgb(242 245 248 / 0.08);
  --color-chip-3: rgb(242 245 248 / 0.08);
  --color-on-chip: #7ba6ff;
  --color-hero-from: #3d7bff;
  --color-hero-via: #1b48b8;
  --color-hero-to: #081226;
  --color-hero-line: #f2f5f8;
  --color-glass: rgb(24 31 44 / 0.66);
  --color-glass-border: rgb(255 255 255 / 0.2);

  --radius-card: 20px;
  --radius-panel: 28px;

  --shadow-card:
    inset 0 1px 0 rgb(255 255 255 / 0.08),
    0 20px 42px -12px rgb(0 0 0 / 0.85),
    0 12px 30px -14px rgb(27 72 184 / 0.26);
  --shadow-card-hover:
    inset 0 1px 0 rgb(255 255 255 / 0.16),
    0 24px 48px -12px rgb(0 0 0 / 0.9),
    0 14px 34px -10px rgb(61 123 255 / 0.34);
  --drop-shadow-logo: 0 3px 6px rgb(0 0 0 / 0.35);

  --text-name: clamp(4.5rem, 20vw, 7.5rem);
  --text-name--line-height: 0.9;
  --text-name--letter-spacing: -0.055em;
}

@custom-variant light (&:where([data-theme="light"], [data-theme="light"] *));

[data-theme="light"] {
  --color-background: #f6f7fd;
  --color-surface: #ffffff;
  --color-border: #d8dcec;
  --color-foreground: #151a2e;
  --color-muted: #444c68;
  --color-brand: #5546c8;
  --color-brand-soft: #4a3db5;
  --color-success: #1b7f4b;
  --color-danger: #c9303a;
  --color-fill: #c9b8ff;
  --color-on-fill: #151a2e;
  --color-chip-1: #a9d8ff;
  --color-chip-2: #a8e6c9;
  --color-chip-3: #ffc9a8;
  --color-on-chip: #151a2e;
  --color-hero-from: #bfcbff;
  --color-hero-via: #e3dcfb;
  --color-hero-to: #f6f7fd;
  --color-hero-line: #ffffff;
  --color-glass: rgb(255 255 255 / 0.72);
  --color-glass-border: rgb(21 26 46 / 0.1);

  --shadow-card:
    0 18px 38px -16px rgb(50 60 120 / 0.2),
    0 4px 12px -4px rgb(50 60 120 / 0.08);
  --shadow-card-hover:
    0 22px 44px -16px rgb(50 60 120 / 0.28),
    0 10px 26px -10px rgb(85 70 200 / 0.2);
  --drop-shadow-logo: 0 3px 6px rgb(50 60 120 / 0.22);
}

@theme inline {
  --font-sans: var(--font-host-grotesk);
}

@utility bg-hero {
  background-image: linear-gradient(
    180deg,
    var(--color-hero-from) 0%,
    var(--color-hero-via) 62%,
    var(--color-hero-to) 100%
  );
}

@utility glass {
  background-color: var(--color-glass);
  border: 1px solid var(--color-glass-border);
  backdrop-filter: blur(14px);
}
```

`src/styles/globals.css`:

```css
@import "tailwindcss";
@import "./tokens.css";
```

`src/app/[lang]/layout.tsx`:

```tsx
import { Host_Grotesk } from "next/font/google";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
});

// <html lang={lang} className={hostGrotesk.variable}>
```