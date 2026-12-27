# Diseño: cris.build

Fuente de verdad de lo visual. Si algo cambia aquí, cambia también en `src/styles/tokens.css`.

## Personalidad

Interfaz suave con efecto vidrio: un degradado azul, paneles semitransparentes, bordes finos y esquinas redondeadas.
Lo propio son las líneas de cancha, la entrada tipo formación y los proyectos contados como jugadas.

Solo modo oscuro.

## Colores

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `background` | `#05070B` | Fondo de la página |
| `surface` | `#121824` | Paneles sobre el fondo |
| `border` | `#2A3240` | Bordes de los paneles |
| `foreground` | `#F2F5F8` | Texto y botón principal |
| `muted` | `#A9B5C5` | Texto secundario |
| `brand` | `#3D7BFF` | Color de marca, foco del teclado, flechas de las jugadas |
| `brand-soft` | `#7BA6FF` | Links y hover |
| `brand-deep`, `brand-night` | `#1B48B8`, `#081226` | Solo para el degradado |
| `success` | `#2FBF71` | Resultado |
| `danger` | `#FF5A5A` | Problema o lo descartado |
| `glass`, `glass-border` | Semitransparentes | Efecto vidrio |

### Reglas

1. El verde y el rojo solo aparecen dentro de las jugadas, y siempre con forma: círculo y equis.
2. No poner texto pequeño blanco sobre `brand`: el contraste es 3,5 y el mínimo es 4,5. Sobre ese azul va texto oscuro.
3. Sobre vidrio solo van `foreground` y `muted`.
4. No usar colores por fuera de esta tabla. Los de Tailwind quedan desactivados.

## Degradado

Uno solo en toda la página: `bg-hero`, detrás de la foto. No va en textos, botones ni tarjetas.
Abajo, el panel del banner se funde con `background`: ahí van el texto y la cinta.
Sus cortes (`brand` 0 %, `brand-deep` 62 %, `brand-night` 100 %) son los del fondo del video: el video ocupa el alto del panel, sube con el degradado un 5.8 % y, desde `lg`, sus bordes se funden con una máscara para que no se note el corte.

## Vidrio

Clase `glass`. Solo en lo que flota sobre otra cosa: el menú, el cambio de idioma, las pestañas y los datos del banner. Sobre fondo liso se usa `surface`: debajo de `xl` (1280 px) las pestañas y los datos van fuera del panel y pasan a `surface`, igual que el menú en la página de un caso.

## Banner

- El nombre va directo sobre la foto, sin placa. Desde `xl` ocupa el espacio entre el borde y el hombro; por debajo va sobre el fundido.
- **El arco es un pase:** sale del nombre y llega a los datos. Nunca cruza la cara. Solo desde `xl`.
- Iconos de línea (`lucide-react`): en los datos (`brand-soft`), en los badges de "Más trabajos", en "Descargar CV" y en la pausa del carrusel.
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
  --color-brand-deep: #1b48b8;
  --color-brand-night: #081226;
  --color-success: #2fbf71;
  --color-danger: #ff5a5a;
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

@theme inline {
  --font-sans: var(--font-host-grotesk);
}

@utility bg-hero {
  background-image: linear-gradient(
    180deg,
    var(--color-brand) 0%,
    var(--color-brand-deep) 62%,
    var(--color-brand-night) 100%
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