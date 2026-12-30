"use client";

import { type PointerEvent, useEffect, useState } from "react";

import type { Job } from "@/content/experience";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Horizontal from lg up, with labels above and below the line; a vertical list on smaller screens.
 * The detail of a job opens in place of its label.
 */
export function Timeline({ jobs, locale }: { jobs: Job[]; locale: Locale }) {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenId(null);
    };
    const onPointer = (event: globalThis.PointerEvent) => {
      if (!(event.target as Element).closest(`[data-job="${openId}"]`)) setOpenId(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openId]);

  const mouseOnly = (action: () => void) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") action();
  };

  return (
    <>
      <ol
        data-timeline
        className="before:bg-border relative border-l-2 lg:grid lg:h-[220px] lg:grid-cols-5 lg:border-0 lg:before:absolute lg:before:inset-x-0 lg:before:top-1/2 lg:before:h-0.5"
      >
        {jobs.map((job, i) => {
          const open = openId === job.id;
          const below = i % 2 === 1;

          return (
            <li
              key={job.id}
              data-job={job.id}
              className="pointer-events-none relative grid pb-3.5 pl-6 lg:static lg:block lg:p-0"
              onPointerLeave={mouseOnly(() => setOpenId(null))}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenId(null);
              }}
            >
              {/* The column the dot, the stem and the pop-up are placed against. */}
              <div className="contents lg:relative lg:block lg:h-full">
                <span
                  aria-hidden="true"
                  className={cn(
                    "border-brand absolute top-5 -left-[7px] size-3 rounded-full border-2 lg:top-1/2 lg:left-1/2 lg:-mt-[5px] lg:-ml-1.5",
                    job.current ? "bg-brand" : "bg-background",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-border absolute left-1/2 hidden h-[34px] w-px lg:block",
                    below ? "top-1/2" : "bottom-1/2",
                  )}
                />
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`job-${job.id}`}
                  className={cn(
                    "bg-card/60 motion-safe:animate-float pointer-events-auto col-start-1 row-start-1 self-start justify-self-start rounded-2xl border px-4 py-2.5 text-left lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:text-center lg:whitespace-nowrap backdrop-blur-md transition-opacity duration-500 motion-reduce:transition-none",
                    below ? "lg:top-[calc(50%+34px)]" : "lg:bottom-[calc(50%+34px)]",
                    open && "opacity-0",
                  )}
                  // Out of step with each other, so they drift instead of bouncing together.
                  style={{ animationDelay: `${-i * 1.1}s` }}
                  onPointerEnter={mouseOnly(() => setOpenId(job.id))}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) setOpenId(job.id);
                  }}
                  // detail is 0 when the button is pressed from the keyboard, which can also close it.
                  onClick={(event) => setOpenId(open && event.detail === 0 ? null : job.id)}
                >
                  <span className="block text-[17px] leading-tight font-bold">{job.company}</span>
                  <span className="text-brand font-mono text-xs">{job.period[locale]}</span>
                </button>
                <div
                  id={`job-${job.id}`}
                  className={cn(
                    "border-brand bg-card pointer-events-auto z-[5] col-start-1 row-start-1 rounded-2xl border px-4.5 py-4 lg:absolute lg:block lg:w-[340px] motion-safe:max-lg:animate-in motion-safe:max-lg:fade-in motion-safe:max-lg:zoom-in-95 max-lg:duration-500 lg:transition-[opacity,translate,scale,visibility] lg:duration-500 lg:ease-out motion-reduce:transition-none",
                    below
                      ? "lg:top-[calc(50%+34px)] lg:origin-top"
                      : "lg:bottom-[calc(50%+34px)] lg:origin-bottom",
                    i === 0 && "lg:left-0",
                    i === jobs.length - 1 && "lg:right-0",
                    i > 0 && i < jobs.length - 1 && "lg:left-1/2 lg:-translate-x-1/2",
                    open
                      ? "lg:visible lg:opacity-100"
                      : "hidden lg:invisible lg:translate-y-3 lg:scale-95 lg:opacity-0",
                  )}
                >
                  <p className="text-brand font-mono text-xs">{job.period[locale]}</p>
                  <h3 className="text-[22px] leading-tight font-bold">{job.company}</h3>
                  <p className="text-muted-foreground text-sm">{job.role[locale]}</p>
                  <p className="mt-2 mb-2.5">{job.summary[locale]}</p>
                  <ul className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {job.tags.map((tag) => (
                      <li key={tag} className="rounded-full border px-2.5 py-0.5">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <noscript>
        <style>{`@layer base {
          [data-timeline] { display: block !important; height: auto !important; }
          [data-timeline]::before { display: none !important; }
          [data-job] button, [data-job] [aria-hidden] { display: none !important; }
          [data-job] > div > div { display: block !important; position: static !important; width: auto !important; margin-bottom: 0.75rem; visibility: visible !important; opacity: 1 !important; translate: none !important; scale: none !important; }
        }`}</style>
      </noscript>
    </>
  );
}
