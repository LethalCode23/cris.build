import { cn } from "@/lib/utils";

/** Card en reposo con borde; la sombra solo en hover y solo si es clickeable. */
export function Card({
  interactive,
  className,
  children,
}: {
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface p-6",
        interactive && "transition-shadow duration-150 ease-brand hover:border-border-strong hover:shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
