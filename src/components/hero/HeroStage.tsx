"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { StatGroup, StatGroupId } from "@/content/types";
import { useHeroIntro } from "@/hooks/useHeroIntro";
import { HeroVideo } from "./HeroVideo";
import { StatCard } from "./StatCard";
import { StatTabs } from "./StatTabs";

type Props = {
  name: string;
  groups: StatGroup[];
  tabsLabel: string;
  poster: string;
  /** Ruta del video de la entrada. */
  video: string;
  header: React.ReactNode;
};

type Phase = "idle" | "exiting" | "entering";

const EXIT_MS = 150;
const ENTER_MS = 350;
const STAGGER_MS = 60;

function formatAnnouncement(group: StatGroup): string {
  const stats = [...group.left, ...group.right].map((s) => `${s.label}: ${s.value}`).join(". ");
  return `${group.name}. ${stats}.`;
}

/**
 * Escenario del banner y único componente de cliente.
 * Guarda el grupo activo de datos y coordina la transición de pestañas. La entrada con video la lleva `useHeroIntro`.
 */
export function HeroStage({ name, groups, tabsLabel, poster, video, header }: Props) {
  const initialId: StatGroupId = (groups.find((g) => g.id === "profile") ?? groups[0]).id;

  const [activeId, setActiveId] = useState<StatGroupId>(initialId);
  const [renderedId, setRenderedId] = useState<StatGroupId>(initialId);
  const [phase, setPhase] = useState<Phase>("idle");
  const [announcement, setAnnouncement] = useState("");

  const statsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const introStyle = useHeroIntro(videoRef, video);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Debajo de lg los datos están en flujo: reserva el alto del grupo más alto para que nada salte al cambiar.
  useLayoutEffect(() => {
    const container = statsRef.current;
    if (!container) return;

    const measure = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        container.style.removeProperty("--stats-h");
        return;
      }

      const panels = container.querySelectorAll<HTMLElement>("[data-group]");
      let maxHeight = 0;

      panels.forEach((panel) => {
        const wasHidden = panel.hidden;
        if (wasHidden) panel.hidden = false;
        const height = panel.getBoundingClientRect().height;
        if (height > maxHeight) maxHeight = height;
        if (wasHidden) panel.hidden = true;
      });

      if (maxHeight > 0) {
        container.style.setProperty("--stats-h", `${Math.ceil(maxHeight)}px`);
      }
    };

    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [groups]);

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

      const cardCount = nextGroup ? nextGroup.left.length + nextGroup.right.length : 4;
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
    <>
      <div
        style={introStyle}
        className="relative mx-auto max-w-[1600px] [--hero-h:min(72svh,540px)] lg:[--hero-h:clamp(560px,calc(100svh-8rem),860px)]"
      >
        <div className="relative h-(--hero-h) overflow-hidden rounded-panel bg-hero">
          <HeroVideo poster={poster} videoRef={videoRef} />
        </div>

        <div className="absolute inset-x-2 top-2 z-20 sm:inset-x-4 sm:top-4">{header}</div>

        {/* Datos: dos columnas bajo la placa en celular; a los lados del video desde lg. */}
        <div
          ref={statsRef}
          className="mt-[calc(var(--text-name)/2_+_12px_+_1.25rem)] min-h-(--stats-h,0px) lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:mt-0 lg:h-(--hero-h) lg:min-h-0"
        >
          {groups.map((group) => {
            const isRendered = group.id === renderedId;
            return (
              <div
                key={group.id}
                hidden={!isRendered}
                data-group={group.id}
                data-phase={isRendered && phase !== "idle" ? phase : undefined}
                className="[[hidden]]:hidden not-[[hidden]]:grid grid-cols-2 grid-rows-[auto_auto] content-start gap-3 not-[[hidden]]:lg:flex lg:h-full lg:items-center lg:justify-between lg:px-8"
              >
                <dl
                  data-side="left"
                  className="pointer-events-auto row-span-2 grid grid-rows-subgrid lg:flex lg:w-[clamp(13rem,19vw,17.5rem)] lg:flex-col lg:gap-3"
                >
                  {group.left.map((stat) => (
                    <StatCard key={stat.label} stat={stat} />
                  ))}
                </dl>
                <dl
                  data-side="right"
                  style={
                    {
                      "--side-delay": `${group.left.length * STAGGER_MS}ms`,
                      "--intro-offset": group.left.length,
                    } as CSSProperties
                  }
                  className="pointer-events-auto row-span-2 grid grid-rows-subgrid lg:flex lg:w-[clamp(13rem,19vw,17.5rem)] lg:flex-col lg:gap-3"
                >
                  {group.right.map((stat) => (
                    <StatCard key={stat.label} stat={stat} />
                  ))}
                </dl>
              </div>
            );
          })}
        </div>

        <div
          data-intro-item="name"
          className="glass absolute top-(--hero-h) left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-card px-6 py-3 lg:px-10"
        >
          <h1 id="hero-name" className="text-name font-semibold whitespace-nowrap">
            {name}
          </h1>
        </div>
      </div>

      <div
        data-intro-item="tabs"
        style={introStyle}
        className="mt-6 flex justify-center lg:mt-[calc(var(--text-name)/2_+_12px_+_1.75rem)]"
      >
        <StatTabs groups={groups} activeId={activeId} label={tabsLabel} onSelect={handleSelect} />
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </>
  );
}
