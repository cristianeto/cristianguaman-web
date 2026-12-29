"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

import { showFigure } from "./figure-store";
import type { ShapeName } from "./shapes";

/** A section of the page that owns the figure while it crosses the middle of the screen. */
export function StageSection({
  figure,
  ...props
}: ComponentProps<"section"> & { figure: ShapeName }) {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setCurrent(entry.isIntersecting), {
      rootMargin: "-50% 0px -50% 0px",
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (current) showFigure(figure);
  }, [current, figure]);

  return <section ref={ref} {...props} />;
}
