type Props = {
  /** Ancla del menú. */
  id: string;
  title: string;
  /** Botón al lado del título. */
  action?: React.ReactNode;
  children: React.ReactNode;
};

/** Marco de una sección del inicio, con su título. */
export function Section({ id, title, action, children }: Props) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-8 px-3 pt-8 pb-24 sm:px-4">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-3 sm:px-0">
          <h2 id={titleId} className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
            {title}
          </h2>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
