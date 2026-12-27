"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroMedia } from "@/constants/profile";
import type { StatGroup, StatGroupId } from "@/content/types";
import { useHeroIntro } from "@/hooks/useHeroIntro";
import { cn } from "@/lib/utils";
import { HeroArc } from "./HeroArc";
import { HeroVideo } from "./HeroVideo";
import { StatCard } from "./StatCard";
import { StatTabs } from "./StatTabs";

type Props = {
  groups: StatGroup[];
  tabsLabel: string;
  /** Video de la entrada y su poster, por modo. */
  media: HeroMedia;
  header: React.ReactNode;
  /** Carrusel de tecnologías. */
  strip: React.ReactNode;
  /** Nombre, rol, frase y botones: se arman en el servidor. */
  children: React.ReactNode;
};

type Phase = "idle" | "exiting" | "entering";

const EXIT_MS = 150;
const ENTER_MS = 350;
const STAGGER_MS = 60;

function formatAnnouncement(group: StatGroup): string {
  const stats = group.stats.map((s) => `${s.label}: ${s.value}`).join(". ");
  return `${group.name}. ${stats}.`;
}

/**
 * Escenario del banner.
 * Guarda el grupo activo de datos y coordina la transición de pestañas. La entrada con video la lleva `useHeroIntro`.
 */
export function HeroStage({ groups, tabsLabel, media, header, strip, children }: Props) {
  const initialId: StatGroupId = (groups.find((g) => g.id === "profile") ?? groups[0]).id;

  const [activeId, setActiveId] = useState<StatGroupId>(initialId);
  const [renderedId, setRenderedId] = useState<StatGroupId>(initialId);
  const [phase, setPhase] = useState<Phase>("idle");
  const [announcement, setAnnouncement] = useState("");
  // Cada cambio de pestaña es un pase: la luz recorre el arco (`HeroArc`).
  const [pass, setPass] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const introStyle = useHeroIntro(videoRef, media.dark.video, media.light.video);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelect = useCallback(
    (nextId: StatGroupId) => {
      if (nextId === activeId) return;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      setActiveId(nextId);

      const nextGroup = groups.find((g) => g.id === nextId);
      if (nextGroup) {
        setAnnouncement(formatAnnouncement(nextGroup));
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setRenderedId(nextId);
        setPhase("idle");
        return;
      }

      setPass((count) => count + 1);

      const cardCount = nextGroup ? nextGroup.stats.length : 3;
      const totalEnterMs = ENTER_MS + Math.max(0, cardCount - 1) * STAGGER_MS;

      if (renderedId === nextId) {
        setPhase("entering");
        timerRef.current = setTimeout(() => {
          setPhase("idle");
          timerRef.current = null;
        }, totalEnterMs);
        return;
      }

      setPhase("exiting");
      timerRef.current = setTimeout(() => {
        setRenderedId(nextId);
        setPhase("entering");
        timerRef.current = setTimeout(() => {
          setPhase("idle");
          timerRef.current = null;
        }, totalEnterMs);
      }, EXIT_MS);
    },
    [activeId, groups, renderedId],
  );

  return (
    <div
      style={introStyle}
      className="relative mx-auto max-w-[1600px] [--hero-h:clamp(560px,calc(100svh-6rem),760px)] xl:[--hero-h:clamp(620px,calc(100svh-2rem),900px)]"
    >
      <div className="absolute inset-x-2 top-2 z-20 sm:inset-x-4 sm:top-4 xl:inset-x-[42px] xl:top-6">{header}</div>

      <div className="relative h-(--hero-h) overflow-hidden rounded-panel bg-background">
        <HeroVideo posters={{ dark: media.dark.poster, light: media.light.poster }} videoRef={videoRef} />
        <HeroArc pass={pass} />
        <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 xl:right-auto xl:bottom-[104px] xl:left-[42px]">
          {children}
        </div>
      </div>

      {/* Datos: debajo del panel, y a la derecha de la foto desde xl. */}
      <div className="mt-5 xl:absolute xl:right-[42px] xl:bottom-[100px] xl:z-10 xl:mt-0 xl:w-[clamp(15.75rem,19vw,18.75rem)]">
        <div data-intro-item="tabs" className="flex max-xl:justify-center">
          <StatTabs groups={groups} activeId={activeId} label={tabsLabel} onSelect={handleSelect} />
        </div>

        {/* Los grupos comparten celda: el espacio es siempre el del más alto y nada salta al cambiar. */}
        <div className="mt-3 grid">
          {groups.map((group) => {
            const isRendered = group.id === renderedId;
            return (
              <dl
                key={group.id}
                data-group={group.id}
                data-active={isRendered ? "" : undefined}
                data-phase={isRendered && phase !== "idle" ? phase : undefined}
                className={cn(
                  "col-start-1 row-start-1 grid content-start gap-2.5 md:max-xl:auto-cols-fr md:max-xl:grid-flow-col",
                  !isRendered && "invisible",
                )}
              >
                {group.stats.map((stat) => (
                  <StatCard key={stat.label} stat={stat} />
                ))}
              </dl>
            );
          })}
        </div>
      </div>

      {/* Carrusel: de borde a borde de la pantalla, y al 60 % del panel desde xl. */}
      <div
        data-intro-item="strip"
        className="-mx-3 mt-5 sm:-mx-4 xl:absolute xl:inset-x-[20%] xl:bottom-3 xl:z-10 xl:mx-0 xl:mt-0"
      >
        {strip}
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
