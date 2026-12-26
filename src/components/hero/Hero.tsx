import type { HeroContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { HeroStage } from "./HeroStage";

type Props = {
  name: string;
  headline: string;
  hero: HeroContent;
  contactLabel: string;
  poster: string;
  /** Video de la entrada (bloque C). */
  video: string;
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

export function Hero({ name, headline, hero, contactLabel, poster, video, header }: Props) {
  return (
    <section aria-labelledby="hero-name" className="overflow-x-clip px-3 pt-3 pb-16 sm:px-4 sm:pt-4">
      <HeroStage
        name={name}
        groups={hero.groups}
        tabsLabel={hero.tabsLabel}
        poster={poster}
        video={video}
        header={header}
      />

      <div className="mx-auto mt-10 flex max-w-[1600px] flex-col items-center gap-6 text-center lg:flex-row lg:justify-center lg:gap-12 lg:text-left">
        <p className="max-w-[30ch] text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {headline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Button href="#proyectos">{hero.cta}</Button>
          <TextLink href="#contacto">{contactLabel}</TextLink>
        </div>
      </div>
    </section>
  );
}
