"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { FigureCanvas } from "@/components/motion/figure-canvas";
import { cn } from "@/lib/utils";

import { useConsentPrompt } from "./use-consent-prompt";

/** An arrow made of particles that takes the visitor back up, once the first screen is left behind. */
export function BackToTop() {
  const t = useTranslations("Header");
  const firstScreen = useRef<HTMLDivElement>(null);
  const [pastFirstScreen, setPastFirstScreen] = useState(false);
  // While the question is on screen the arrow would sit on it.
  const asking = useConsentPrompt();
  const shown = pastFirstScreen && !asking;

  useEffect(() => {
    if (!firstScreen.current) return;
    // Under load several entries arrive together: only the last one is current.
    const observer = new IntersectionObserver((entries) =>
      setPastFirstScreen(!entries[entries.length - 1].isIntersecting),
    );
    observer.observe(firstScreen.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={firstScreen}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-svh w-px"
      />
      <nav aria-label={t("top")}>
        <a
          href="#top"
          className={cn(
            "group bg-background/85 focus-visible:outline-brand hover:border-brand fixed right-4 bottom-4 z-40 flex size-16 items-center justify-center rounded-full border outline-offset-4 backdrop-blur-md focus-visible:outline-2 motion-safe:transition-[opacity,translate,visibility] motion-safe:duration-300",
            !shown && "invisible translate-y-3 opacity-0",
          )}
        >
          <span className="block h-12 w-11 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-active:-translate-y-2">
            <FigureCanvas figure="arrow" active={shown} count={380} />
          </span>
          <span className="sr-only">{t("top")}</span>
        </a>
      </nav>
    </>
  );
}
