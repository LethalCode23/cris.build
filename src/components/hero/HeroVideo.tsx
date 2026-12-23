import Image from "next/image";

type Props = {
  poster: string;
};

/**
 * Centro del banner. Ocupa todo el alto del panel con proporción 16:9: el degradado del video coincide
 * con `bg-hero` (62 % y 100 %), así que a los lados no se nota el corte. En celular se recorta a los lados.
 * Bloque A: solo la imagen final. El video y la entrada llegan en el bloque C.
 */
export function HeroVideo({ poster }: Props) {
  return (
    <div aria-hidden="true" className="absolute inset-y-0 left-1/2 aspect-video h-full -translate-x-1/2">
      <Image
        src={poster}
        alt=""
        fill
        preload
        sizes="(min-width: 1024px) 1530px, 960px"
        className="object-cover"
      />
    </div>
  );
}
