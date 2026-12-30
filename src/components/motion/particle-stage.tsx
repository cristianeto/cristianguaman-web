"use client";

import dynamic from "next/dynamic";

// Decorative and heavy: it loads after the text, and only in the browser.
const ParticleCanvas = dynamic(
  () => import("./particle-canvas").then((module) => module.ParticleCanvas),
  { ssr: false },
);

/**
 * Column where the portrait lives. It sticks while the section beside it scrolls.
 */
export function ParticleStage() {
  return (
    <div aria-hidden="true" className="absolute inset-y-0 right-0 w-full lg:w-[52vw]">
      {/* Below the header, which is solid: the head of the portrait must not hide behind it. */}
      <div className="sticky top-18 h-[calc(46svh-4.5rem)] short:h-[calc(34svh-4.5rem)] lg:h-[calc(100svh-4.5rem)]">
        <div className="absolute inset-x-[6%] inset-y-[8%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_12%,transparent),transparent)]" />
        <div className="relative size-full">
          <ParticleCanvas />
        </div>
      </div>
    </div>
  );
}
