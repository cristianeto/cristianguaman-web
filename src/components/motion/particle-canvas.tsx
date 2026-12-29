"use client";

import { useEffect, useRef } from "react";

import { startParticles } from "./particle-engine";
import type { ShapeName } from "./shapes";
import { useReducedMotion } from "./use-reduced-motion";

export function ParticleCanvas({ shape }: { shape: ShapeName }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (ref.current) return startParticles(ref.current, shape, still);
  }, [shape, still]);

  return <canvas ref={ref} data-testid="particles" className="block size-full" />;
}
