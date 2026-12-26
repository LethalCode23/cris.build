import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  /** El link descarga un archivo: usa `<a>`, porque `Link` es solo para rutas. */
  download?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Botón principal (DESIGN.md: `foreground` con texto oscuro, `rounded-full`, mínimo 44 px). Es un link. */
export function Button({ href, download = false, className, children }: Props) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-6",
    "text-[17px] leading-[1.3] font-semibold text-background",
    "transition-colors duration-200 hover:bg-brand-soft",
    className,
  );

  if (download) {
    return (
      <a href={href} download className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
