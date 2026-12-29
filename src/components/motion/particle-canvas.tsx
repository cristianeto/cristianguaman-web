"use client";

import { useEffect, useRef } from "react";

import { watchFigure } from "./figure-store";
import { startParticles } from "./particle-engine";
import { useReducedMotion } from "./use-reduced-motion";

export function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    const particles = startParticles(ref.current, still);
    const unwatch = watchFigure(particles.show);
    return () => {
      unwatch();
      particles.stop();
    };
  }, [still]);

  return <canvas ref={ref} data-testid="particles" className="block size-full" />;
}
