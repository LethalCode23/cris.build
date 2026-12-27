import type { HeroContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import type { HeroMedia } from "@/constants/profile";
import type { StripTech } from "@/constants/techLogos";
import { HeroStage } from "./HeroStage";
import { TechStrip } from "./TechStrip";

type Props = {
  name: string;
  role: string;
  headline: string;
  hero: HeroContent;
  contactLabel: string;
  /** Video de la entrada y su poster, por modo. */
  media: HeroMedia;
  tech: StripTech[];
  /** El menú lo arma la página (una sección no importa otra) y flota sobre el panel. */
  header: React.ReactNode;
};

/*
 * Medidas, todas a partir de --hero-h (alto del panel, en HeroStage):
 * - La foto mide lo que mide el panel, así que los hombros quedan a 0.285 de ese alto desde el centro y los codos a 0.335.
 * - Desde `xl` el nombre ocupa el espacio entre el borde y el hombro (mide unas 3.03 veces su letra) y la frase, hasta el codo.
 * Las clases van escritas completas: Tailwind no ve clases armadas en tiempo de ejecución.
 */
export function Hero({ name, role, headline, hero, contactLabel, media, tech, header }: Props) {
  return (
    <section aria-labelledby="hero-name" className="overflow-x-clip px-3 pt-3 pb-12 sm:px-4 sm:pt-4 xl:pb-4">
      <HeroStage
        groups={hero.groups}
        tabsLabel={hero.tabsLabel}
        media={media}
        header={header}
        strip={<TechStrip items={tech} label={hero.techLabel} pauseLabel={hero.techPause} playLabel={hero.techPlay} />}
      >
        <h1
          id="hero-name"
          data-intro-name=""
          className="-ml-[0.025em] w-fit pr-[0.07em] text-name font-semibold whitespace-nowrap xl:[--text-name:min(150px,calc((50vw-0.285*var(--hero-h)-3.6rem)/3.03))]"
        >
          {name}
        </h1>
        <p
          data-intro-item="role"
          className="mt-3 text-[22px] leading-[1.3] font-semibold tracking-[-0.01em] xl:mt-4 xl:text-[26px]"
        >
          {role}
        </p>
        <p
          data-intro-item="headline"
          className="mt-2 max-w-[34ch] text-[18px] leading-[1.45] xl:max-w-[min(27.5rem,calc(50vw-0.335*var(--hero-h)-3.5rem))] xl:text-[20px]"
        >
          {headline}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button href="#proyectos">{hero.cta}</Button>
          <TextLink href="#contacto">{contactLabel}</TextLink>
        </div>
      </HeroStage>
    </section>
  );
}
