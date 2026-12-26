import Image from "next/image";
import type { Ref } from "react";

type Props = {
  poster: string;
  videoRef: Ref<HTMLVideoElement>;
};

/**
 * Centro del banner. Ocupa todo el alto del panel con proporción 16:9: el degradado del video coincide
 * con `bg-hero` (62 % y 100 %), y desde `lg` los bordes se funden con una máscara para que no se note el corte. En celular se recorta a los lados.
 *
 * El `<video>` no trae `src` ni `poster` en el HTML: `useHeroIntro` le pone el `src` solo si la entrada va a correr.
 * Qué se ve en cada estado (CSS en `globals.css` → "Entrada del banner"):
 * - sin JS, movimiento reducido o entrada ya vista: el poster.
 * - `waiting` / `playing`: el video (o el degradado mientras carga); el poster no se pinta.
 * - `done` después de correr (`data-video="played"`): se queda el último fotograma del video.
 * - `done` por fallback: el poster.
 */
export function HeroVideo({ poster, videoRef }: Props) {
  return (
    <div
      aria-hidden="true"
      data-hero-media
      className="absolute inset-y-0 left-1/2 aspect-video h-full -translate-x-1/2 lg:mask-x-from-90% lg:mask-x-to-100%"
    >
      <Image
        data-hero-poster
        src={poster}
        alt=""
        fill
        preload
        sizes="(min-width: 1024px) 1530px, 960px"
        className="object-cover"
      />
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
  );
}
