import type { ContactContent, NavContent } from "@/content/types";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/utils";
import { ThemeSwitch } from "./ThemeSwitch";

type ContactLinks = {
  linkedin: string;
  github: string;
};

type Props = {
  name: string;
  year: number;
  contact: ContactLinks;
  sourceCode: string;
  text: ContactContent;
  /** Textos del botón de modo. Aquí solo sale debajo de `md`; desde ahí está en el menú. */
  theme: NavContent["theme"];
  /** Página del caso: mismo ancho que su texto. */
  narrow?: boolean;
};

/** Pie de página con nombre, año y enlaces externos. */
export function Footer({ name, year, contact, sourceCode, text, theme, narrow = false }: Props) {
  return (
    <footer className="px-3 pb-10 sm:px-4 sm:pb-12">
      <div
        className={cn(
          "mx-auto flex flex-col gap-4 border-t border-border px-3 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-0",
          narrow ? "max-w-[1072px]" : "max-w-[1600px]",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-[16px] text-muted">
            {name} · {year}
          </p>
          <div className="md:hidden">
            <ThemeSwitch {...theme} className="border border-border bg-surface" />
          </div>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <li>
            <TextLink href={contact.linkedin} externalLabel={text.external}>
              {text.linkedin}
            </TextLink>
          </li>
          <li>
            <TextLink href={contact.github} externalLabel={text.external}>
              {text.github}
            </TextLink>
          </li>
          <li>
            <TextLink href={sourceCode} externalLabel={text.external}>
              {text.sourceCode}
            </TextLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
