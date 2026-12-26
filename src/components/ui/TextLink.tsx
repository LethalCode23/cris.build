import Link from "next/link";

type Props = {
  href: string;
  /** Aviso para lectores de pantalla cuando el enlace sale del sitio. */
  externalLabel?: string;
  children: React.ReactNode;
};

const linkClass =
  "inline-flex min-h-11 items-center rounded-sm text-[16px] leading-[1.3] font-semibold text-brand-soft underline decoration-1 underline-offset-4 transition-[color,text-underline-offset,text-decoration-thickness] duration-200 hover:text-foreground hover:decoration-2 hover:underline-offset-[7px] active:text-foreground";

const isInternalHref = (href: string) => href.startsWith("/") || href.startsWith("#");

/** Link de texto (DESIGN.md: `brand-soft`, mínimo 44 px de alto). */
export function TextLink({ href, externalLabel, children }: Props) {
  const content = (
    <>
      {children}
      {externalLabel && <span className="sr-only">{` (${externalLabel})`}</span>}
    </>
  );

  if (!isInternalHref(href)) {
    const isHttp = href.startsWith("http://") || href.startsWith("https://");
    return (
      <a href={href} rel={isHttp ? "noopener noreferrer" : undefined} className={linkClass}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {content}
    </Link>
  );
}
