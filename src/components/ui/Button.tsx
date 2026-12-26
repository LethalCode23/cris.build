import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

/** Botón principal (DESIGN.md: `foreground` con texto oscuro, `rounded-full`, mínimo 44 px). Es un link. */
export function Button({ href, className, children }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-6",
        "text-[17px] leading-[1.3] font-semibold text-background",
        "transition-colors duration-200 hover:bg-brand-soft",
        className,
      )}
    >
      {children}
    </Link>
  );
}
