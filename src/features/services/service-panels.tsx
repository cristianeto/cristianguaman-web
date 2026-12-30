"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { FigureCanvas } from "@/components/motion/figure-canvas";
import { useMediaQuery } from "@/components/motion/use-media-query";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { Button } from "@/components/ui/button";
import type { Service } from "@/content/services";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

import { ServiceDetail } from "./service-detail";

/** Panels stand side by side from this width; below it they stack. */
const WIDE = "(min-width: 1280px)";

export function ServicePanels({
  services,
  locale,
  heading,
  labels,
}: {
  services: Service[];
  locale: Locale;
  heading: ReactNode;
  labels: { pause: string; resume: string };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const still = useReducedMotion();
  const wide = useMediaQuery(WIDE);
  // Stacked panels would push the text being read, so only the row advances by itself.
  const advances = wide && !still;

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      {
        threshold: 0.4,
      },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        {heading}
        {advances && (
          <Button variant="outline" className="tap-y" onClick={() => setPaused(!paused)}>
            {paused ? labels.resume : labels.pause}
          </Button>
        )}
      </div>
      <div ref={ref} data-panels className="flex flex-col gap-2 xl:h-[540px] xl:flex-row">
        {services.map((service, i) => {
          const active = i === open;
          const bodyId = `service-${service.id}`;
          const choose = () => {
            setOpen(i);
            setHeld(true);
          };
          return (
            <article
              key={service.id}
              data-panel
              data-open={active}
              className={cn(
                "bg-card relative overflow-hidden rounded-2xl border ease-in-out motion-safe:transition-[flex-grow,border-color] motion-safe:duration-700",
                active ? "border-brand xl:flex-[3.4_1_0]" : "min-h-19 xl:min-w-0 xl:flex-[1_1_0]",
              )}
              onPointerEnter={(event) => event.pointerType === "mouse" && choose()}
              onPointerLeave={(event) => event.pointerType === "mouse" && setHeld(false)}
              onFocus={choose}
              onBlur={() => setHeld(false)}
            >
              <div
                // A new key replays the fade when the panel opens or closes.
                key={String(active)}
                data-panel-figure
                className={cn(
                  "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700 pointer-events-none absolute",
                  active
                    ? "inset-x-0 top-0 h-52 xl:inset-y-0 xl:right-0 xl:left-[46%] xl:h-auto"
                    : "top-2 right-2 h-15 w-22 xl:inset-x-1.5 xl:top-4 xl:h-36 xl:w-auto",
                )}
              >
                <FigureCanvas figure={service.figure} active={active && inView} />
              </div>

              <h3 className={cn(active && "relative px-5 pt-54 xl:w-70 xl:px-7 xl:pt-7")}>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={bodyId}
                  onClick={() => {
                    choose();
                    setPaused(true);
                  }}
                  className={cn(
                    "focus-visible:outline-ring font-bold focus-visible:outline-2",
                    active
                      ? "text-brand text-left font-mono text-[13px] focus-visible:outline-offset-4"
                      : "absolute inset-0 flex items-center px-5 text-left text-xl focus-visible:-outline-offset-4 xl:items-end xl:justify-center xl:px-0 xl:pb-5",
                  )}
                >
                  <span
                    key={String(active)}
                    className={cn(
                      "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700",
                      !active && "xl:rotate-180 xl:[writing-mode:vertical-rl]",
                    )}
                  >
                    <span className="text-brand me-2 font-mono text-[13px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {service.name[locale]}
                  </span>
                </button>
              </h3>

              <div
                id={bodyId}
                data-panel-body
                className={cn(
                  "relative px-5 pt-2 pb-6 xl:w-70 xl:px-7",
                  active
                    ? "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-backwards motion-safe:delay-300 motion-safe:duration-500"
                    : "hidden",
                )}
              >
                <ServiceDetail service={service} locale={locale} />
              </div>

              {active && inView && advances && !paused && (
                <div
                  data-testid="progress"
                  aria-hidden="true"
                  className="bg-brand animate-progress absolute bottom-0 left-0 h-1 w-full origin-left"
                  style={{ animationPlayState: held ? "paused" : "running" }}
                  onAnimationEnd={() => setOpen((i + 1) % services.length)}
                />
              )}
            </article>
          );
        })}
      </div>
      <noscript>
        <style>{`@layer base {
          [data-panels] { flex-direction: column !important; height: auto !important; }
          [data-panel] { flex: none !important; }
          [data-panel-figure] { display: none !important; }
          [data-panel-body] { display: block !important; }
        }`}</style>
      </noscript>
    </>
  );
}
