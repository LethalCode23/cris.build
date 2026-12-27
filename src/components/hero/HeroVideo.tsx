import Image from "next/image";
import type { Ref } from "react";
import type { Theme } from "@/lib/theme";

type Props = {
  /** Uno por modo: solo se descarga el que se ve. */
  posters: Record<Theme, string>;
  videoRef: Ref<HTMLVideoElement>;
};

/** Sin `preload` ni `loading="eager"`: descargarían los dos posters. El oculto espera a que se cambie de modo. */
const posterProps = { fill: true, fetchPriority: "high", sizes: "(min-width: 1024px) 1530px, 960px" } as const;

/**
 * Fondo del banner. El video mide lo que mide el panel, con proporción 16:9. Su degradado coincide con `bg-hero` (62 % y 100 %),
 * por eso los dos suben juntos un 5.8 %, y desde `lg` los bordes se funden con una máscara. En celular se recorta a los lados.
 * Abajo todo se funde con el fondo de la página: ahí van el texto y la cinta de tecnologías. En claro el fundido empieza más
 * tarde, para no borrar los brazos ni dejar gris la camiseta.
 *
 * El `<video>` no trae `src` ni `poster` en el HTML: `useHeroIntro` le pone el `src` solo si la entrada va a correr.
 * Qué se ve en cada estado (CSS en `globals.css` → "Entrada del banner"):
 * - sin JS, movimiento reducido o entrada ya vista: el poster.
 * - `waiting` / `playing`: el video (o el degradado mientras carga); el poster no se pinta.
 * - `done` después de correr (`data-video="played"`): se queda el último fotograma del video.
 * - `done` por fallback: el poster.
 */
export function HeroVideo({ posters, videoRef }: Props) {
  return (
    <div aria-hidden="true">
      <div className="absolute inset-x-0 -top-[5.8%] h-full bg-hero">
        <div
          data-hero-media
          className="absolute inset-y-0 left-1/2 aspect-video h-full -translate-x-1/2 lg:mask-x-from-90% lg:mask-x-to-100%"
        >
          <Image {...posterProps} data-hero-poster="dark" src={posters.dark} alt="" className="object-cover light:hidden" />
          <Image {...posterProps} data-hero-poster="light" src={posters.light} alt="" className="object-cover not-light:hidden" />
          <video
            ref={videoRef}
            data-hero-video
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
      <div className="absolute inset-x-0 top-[42%] bottom-0 bg-linear-to-b from-transparent via-background/85 via-55% to-background to-90% xl:top-[66%] xl:via-background/85 xl:via-60% xl:to-82% light:max-md:top-[54%] light:md:max-xl:top-[48%] light:max-xl:via-background/92 light:max-xl:via-28% light:max-xl:to-60% light:xl:top-[83%] light:xl:via-background/55 light:xl:via-38% light:xl:to-64%" />
    </div>
  );
}
