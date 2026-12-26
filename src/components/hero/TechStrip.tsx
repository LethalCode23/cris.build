type Props = {
  items: { name: string; logo: string }[];
  /** Nombre accesible de la lista. */
  label: string;
};

/** Cinta de tecnologías: el logo en un solo color y el nombre. Se desliza si no cabe. */
export function TechStrip({ items, label }: Props) {
  return (
    <div className="overflow-x-auto mask-x-from-88% mask-x-to-100% [scrollbar-width:none]">
      <ul aria-label={label} className="flex w-max items-center gap-10 px-[12%] py-2">
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-3 text-[17px] font-semibold whitespace-nowrap">
            <span className="grid size-10 place-items-center rounded-xl border border-border bg-surface">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-foreground">
                <path d={item.logo} />
              </svg>
            </span>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
