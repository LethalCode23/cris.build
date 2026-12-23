import type { HeroContent, StatGroup } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { HeroVideo } from "./HeroVideo";
import { StatCard } from "./StatCard";
import { StatTabs } from "./StatTabs";

type Props = {
  name: string;
  headline: string;
  hero: HeroContent;
  poster: string;
  /** El menú lo arma la página (una sección no importa otra) y flota sobre el panel. */
  header: React.ReactNode;
};

/*
 * Medidas:
 * --hero-h  alto del panel. Celular: hasta 540 px. Desde lg: alto de pantalla menos el espacio de la placa.
 * La placa del nombre queda centrada sobre el borde inferior del panel; su mitad baja ocupa
 * calc(var(--text-name) / 2 + 12px) por debajo, y lo que sigue deja ese espacio (más el aire propio).
 * Las clases van escritas completas: Tailwind no ve clases armadas en tiempo de ejecución.
 */

export function Hero({ name, headline, hero, poster, header }: Props) {
  const active: StatGroup = hero.groups.find((g) => g.id === "profile") ?? hero.groups[0];

  return (
    <section aria-labelledby="hero-name" className="px-3 pt-3 pb-16 sm:px-4 sm:pt-4">
      <div className="relative mx-auto max-w-[1600px] [--hero-h:min(72svh,540px)] lg:[--hero-h:clamp(560px,calc(100svh-8rem),860px)]">
        <div className="relative h-(--hero-h) overflow-hidden rounded-panel bg-hero">
          <HeroVideo poster={poster} />
        </div>

        <div className="absolute inset-x-2 top-2 z-20 sm:inset-x-4 sm:top-4">{header}</div>

        {/* Datos: dos columnas bajo la placa en celular; a los lados del video desde lg. */}
        <div className="mt-[calc(var(--text-name)/2_+_12px_+_1.25rem)] grid grid-cols-2 grid-rows-[auto_auto] gap-3 lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:mt-0 lg:flex lg:h-(--hero-h) lg:items-center lg:justify-between lg:px-8">
          <dl className="row-span-2 grid grid-rows-subgrid lg:flex lg:w-[clamp(13rem,19vw,17.5rem)] lg:flex-col lg:gap-3">
            {active.left.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </dl>
          <dl className="row-span-2 grid grid-rows-subgrid lg:flex lg:w-[clamp(13rem,19vw,17.5rem)] lg:flex-col lg:gap-3">
            {active.right.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </dl>
        </div>

        <div className="glass absolute top-(--hero-h) left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-card px-6 py-3 lg:px-10">
          <h1 id="hero-name" className="text-name font-semibold whitespace-nowrap">
            {name}
          </h1>
        </div>
      </div>

      <div className="mt-6 flex justify-center lg:mt-[calc(var(--text-name)/2_+_12px_+_1.75rem)]">
        <StatTabs groups={hero.groups} activeId={active.id} label={hero.tabsLabel} />
      </div>

      <div className="mx-auto mt-10 flex max-w-[1600px] flex-col items-center gap-6 text-center lg:flex-row lg:justify-center lg:gap-12 lg:text-left">
        <p className="max-w-[30ch] text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {headline}
        </p>
        <Button href="#proyectos">{hero.cta}</Button>
      </div>
    </section>
  );
}
