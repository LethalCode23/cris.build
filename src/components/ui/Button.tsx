import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  /** El link descarga un archivo: usa `<a>`, porque `Link` es solo para rutas. */
  download?: boolean;
  /** Aviso para lectores de pantalla cuando el enlace sale del sitio. */
  externalLabel?: string;
  className?: string;
  children: React.ReactNode;
};

const isInternalHref = (href: string) => href.startsWith("/") || href.startsWith("#");

/** Botón principal (DESIGN.md: `foreground` con texto oscuro, `rounded-full`, mínimo 44 px). Es un link. */
export function Button({ href, download = false, externalLabel, className, children }: Props) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-6",
    "text-[17px] leading-[1.3] font-semibold text-background",
    "transition-colors duration-200 hover:bg-brand-soft",
    className,
  );

  const content = (
    <>
      {children}
      {externalLabel && <span className="sr-only">{` (${externalLabel})`}</span>}
    </>
  );

  if (download || !isInternalHref(href)) {
    const isHttp = href.startsWith("http://") || href.startsWith("https://");
    return (
      <a
        href={href}
        download={download || undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
