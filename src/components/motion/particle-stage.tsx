"use client";

import dynamic from "next/dynamic";

import type { ShapeName } from "./shapes";

// Decorative and heavy: it loads after the text, and only in the browser.
const ParticleCanvas = dynamic(
  () => import("./particle-canvas").then((module) => module.ParticleCanvas),
  { ssr: false },
);

/**
 * Column where the particles live. It sticks while the sections beside it scroll, so later
 * sections can reuse the same canvas with other shapes.
 */
export function ParticleStage({ shape }: { shape: ShapeName }) {
  return (
    <div aria-hidden="true" className="absolute inset-y-0 right-0 w-full lg:w-[52vw]">
      <div className="sticky top-0 h-[46svh] lg:h-svh">
        <div className="absolute inset-x-[6%] inset-y-[8%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_12%,transparent),transparent)]" />
        <div className="relative size-full">
          <ParticleCanvas shape={shape} />
        </div>
      </div>
    </div>
  );
}
