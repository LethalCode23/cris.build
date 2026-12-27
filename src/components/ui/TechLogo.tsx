import type { TechLogoFile } from "@/constants/techLogos";
import { cn } from "@/lib/utils";

type Props = {
  file: TechLogoFile;
  /** Lado en píxeles. Debe coincidir con la clase de tamaño. */
  size: number;
  /** Clase de tamaño: `size-9`. */
  className: string;
  /** Espera a estar cerca de la pantalla. El carrusel no la usa: sus logos aparecerían tarde al entrar. */
  lazy?: boolean;
};

/**
 * Logo real de una tecnología. Va siempre junto a su nombre, por eso el `alt` queda vacío.
 * Con `logoDark` salen las dos versiones y el modo decide cuál se ve. La prioridad baja evita que compitan con el banner.
 */
export function TechLogo({ file, size, className, lazy = false }: Props) {
  const common = {
    alt: "",
    width: size,
    height: size,
    loading: lazy ? "lazy" : undefined,
    decoding: "async",
    fetchPriority: "low",
  } as const;
  const classes = cn("shrink-0 object-contain drop-shadow-logo", className);

  // `<img>` y no `next/image`: son SVG pequeños, no hay nada que optimizar.
  /* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */
  return (
    <>
      <img {...common} src={file.logo} className={cn(classes, file.logoDark && "not-light:hidden")} />
      {file.logoDark && <img {...common} src={file.logoDark} className={cn(classes, "light:hidden")} />}
    </>
  );
  /* eslint-enable @next/next/no-img-element, jsx-a11y/alt-text */
}
