"use client";

import { useEffect, useRef } from "react";

import { startParticles } from "./particle-engine";
import { useReducedMotion } from "./use-reduced-motion";

export function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    return startParticles(ref.current, still);
  }, [still]);

  return <canvas ref={ref} data-testid="particles" className="block size-full" />;
}
