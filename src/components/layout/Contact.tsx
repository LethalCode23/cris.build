import type { ContactContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ContactLinks = {
  email?: string;
  linkedin: string;
};

type Props = {
  contact: ContactLinks;
  text: ContactContent;
  /** Página del caso: mismo ancho que su texto. */
  narrow?: boolean;
};

/** Cierre de página para escribirme: botón al correo cuando exista; mientras tanto, LinkedIn. */
export function Contact({ contact, text, narrow = false }: Props) {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-8 px-3 pb-12 sm:px-4 sm:pb-16">
      <div
        className={cn(
          "mx-auto flex flex-col items-start justify-between gap-6 rounded-panel border border-border bg-surface p-6 sm:p-10 lg:flex-row lg:items-center lg:gap-12 lg:p-14",
          narrow ? "max-w-[1072px]" : "max-w-[1600px]",
        )}
      >
        <h2
          id="contact-title"
          className="max-w-[30ch] text-balance text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]"
        >
          {text.title}
        </h2>

        {contact.email ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={`mailto:${contact.email}`}>{text.emailCta}</Button>
            <p className="break-words select-all text-[17px] text-muted">{contact.email}</p>
          </div>
        ) : (
          <Button href={contact.linkedin} externalLabel={text.external}>
            {text.linkedin}
          </Button>
        )}
      </div>
    </section>
  );
}
