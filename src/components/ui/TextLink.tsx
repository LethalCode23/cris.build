import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
};

/** Link de texto (DESIGN.md: `brand-soft`, mínimo 44 px de alto). */
export function TextLink({ href, children }: Props) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center rounded-sm text-[16px] leading-[1.3] font-semibold text-brand-soft underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-foreground"
    >
      {children}
    </Link>
  );
}
