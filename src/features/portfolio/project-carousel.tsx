"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

import { FigureCanvas } from "@/components/motion/figure-canvas";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

import { ProjectDetail } from "./project-detail";
import { placement, useRing } from "./use-ring";

/** Lifts a card off the page. A dark page hides a black shadow, so there it is a lime glow. */
const CARD_SHADOW = {
  back: "shadow-[0_0_0_1px_rgb(16_21_15/0.06),0_4px_10px_-4px_rgb(16_21_15/0.18),0_18px_32px_-12px_rgb(16_21_15/0.3)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.09),0_10px_32px_-10px_rgb(182_242_60/0.22)]",
  front:
    "border-brand shadow-[0_6px_14px_-6px_rgb(16_21_15/0.22),0_24px_40px_-14px_rgb(16_21_15/0.38)] dark:shadow-[0_12px_44px_-8px_rgb(182_242_60/0.4)]",
};

export function ProjectCarousel({
  projects,
  locale,
  heading,
  labels,
}: {
  projects: Project[];
  locale: Locale;
  heading: ReactNode;
  labels: { pause: string; resume: string };
}) {
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const still = useReducedMotion();
  const { ref, front, bring } = useRing(
    projects.length,
    inView && !still && !paused && !held,
    still,
  );
  const shown = hovered ?? front;
  const body = useRef<HTMLDivElement>(null);

  const release = () => {
    setHeld(false);
    setHovered(null);
  };
  // The ring stops only while the mouse is on a card, a name or the text. A finger cannot
  // hover, so a tap holds it until the next tap elsewhere.
  const hold = {
    onPointerEnter: (event: PointerEvent) => event.pointerType === "mouse" && setHeld(true),
    onPointerLeave: (event: PointerEvent) => event.pointerType === "mouse" && release(),
    onPointerDown: (event: PointerEvent) => event.pointerType !== "mouse" && setHeld(true),
  };

  useEffect(() => {
    const outside = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "mouse" || body.current?.contains(event.target as Node)) return;
      setHeld(false);
      setHovered(null);
    };
    window.addEventListener("pointerdown", outside);
    return () => window.removeEventListener("pointerdown", outside);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver((entries) =>
      setInView(entries[entries.length - 1].isIntersecting),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  const choose = (index: number) => {
    setHovered(null);
    bring(index);
  };

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        {heading}
        {!still && (
          <Button variant="outline" className="tap-y" onClick={() => setPaused(!paused)}>
            {paused ? labels.resume : labels.pause}
          </Button>
        )}
      </div>

      {/* Keyboard focus stops the ring too; the focus left by a click does not. */}
      <div
        ref={body}
        onFocus={(event: FocusEvent) => event.target.matches(":focus-visible") && setHeld(true)}
        onBlur={release}
      >
        {/* A shortcut for the pointer: the named buttons below do the same. */}
        <div
          ref={ref}
          data-ring
          aria-hidden="true"
          className="relative isolate h-84 overflow-hidden [--ring:min(430px,36vw)] md:h-112"
        >
          {projects.map((project, i) => (
            // Hidden from assistive tech and the keyboard on purpose: see above.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
            <div
              key={project.id}
              data-card
              data-front={i === front}
              style={placement(0, i, projects.length)}
              onClick={() => choose(i)}
              {...hold}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                setHeld(true);
                setHovered(i);
              }}
              className={cn(
                "bg-card absolute top-4 left-1/2 -ml-34 flex h-64 w-68 cursor-pointer flex-col overflow-hidden rounded-2xl border border-transparent md:-ml-55 md:h-92 md:w-110",
                i === shown ? CARD_SHADOW.front : CARD_SHADOW.back,
              )}
            >
              <div className="relative min-h-0 flex-1">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover object-left-top"
                  />
                ) : (
                  <FigureCanvas figure={project.figure} active={i === shown && inView} />
                )}
              </div>
              <div className="border-t px-4 py-3">
                <p className="text-brand font-mono text-xs">{project.kind[locale]}</p>
                <p className="text-xl font-bold">{project.name[locale]}</p>
              </div>
              <div className="bg-background pointer-events-none absolute inset-0 opacity-(--shade)" />
            </div>
          ))}
        </div>

        <div
          data-picker
          {...hold}
          className="relative -mt-3 flex flex-wrap justify-center gap-x-1.5 gap-y-3 md:-mt-8"
        >
          {projects.map((project, i) => (
            <Button
              key={project.id}
              variant="outline"
              size="sm"
              aria-pressed={i === shown}
              aria-controls={`project-${project.id}`}
              className={cn("tap-y font-mono", i === shown && "border-brand")}
              onClick={() => choose(i)}
              onFocus={() => bring(i)}
            >
              {project.name[locale]}
            </Button>
          ))}
        </div>

        {/* Every detail shares one cell, so the height does not change as the ring turns. */}
        <div data-details {...hold} className="mx-auto mt-6 grid max-w-3xl">
          {projects.map((project, i) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              // The old text leaves quickly; the new one comes in after it, so they never mix.
              className={cn(
                "ease-out [grid-area:1/1] motion-safe:transition-[opacity,translate,visibility]",
                i === shown
                  ? "delay-200 duration-500"
                  : "invisible translate-y-2 opacity-0 duration-200",
              )}
            >
              <h3 className="mb-2 text-2xl font-bold">{project.name[locale]}</h3>
              <ProjectDetail project={project} locale={locale} />
            </article>
          ))}
        </div>
      </div>

      <noscript>
        <style>{`@layer base {
          [data-ring], [data-picker] { display: none !important; }
          [data-details] > article { grid-area: auto !important; visibility: visible !important; opacity: 1 !important; translate: none !important; }
        }`}</style>
      </noscript>
    </>
  );
}
