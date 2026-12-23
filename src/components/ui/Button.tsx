import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold " +
  "transition-colors duration-150 ease-brand active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "border border-border bg-surface text-ink shadow-xs hover:border-border-strong",
  ghost: "text-ink hover:bg-surface-sunken",
};

type Props = {
  href: string;
  variant?: Variant;
  icon?: LucideIcon;
  /** Para enlaces externos o descargas (no usa next/link). */
  external?: boolean;
  download?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Botón-enlace. Regla de DESIGN.md: un solo `primary` por vista. */
export function Button({ href, variant = "primary", icon: Icon, external, download, className, children }: Props) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      {Icon && <Icon size={16} aria-hidden />}
      {children}
    </>
  );

  if (external || download) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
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
