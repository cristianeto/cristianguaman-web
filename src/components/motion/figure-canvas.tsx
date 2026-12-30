"use client";

import { useEffect, useRef } from "react";

import { samplePoints } from "./sample-points";
import { BOARD, paintShape, type ShapeName } from "./shapes";
import { useReducedMotion } from "./use-reduced-motion";

/** A small figure made of particles. It sways only while `active` and on screen. */
export function FigureCanvas({
  figure,
  active,
  count = 1500,
}: {
  figure: ShapeName;
  active: boolean;
  /** Fewer for a tiny figure, which would otherwise turn into a solid blot. */
  count?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const board = paintShape(figure).getContext("2d")!;
    const data = board.getImageData(0, 0, BOARD.width, BOARD.height).data;
    const points = samplePoints(data, BOARD.width, BOARD.height, count);
    let frame = 0;
    let visible = false;

    const draw = (time: number) => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
      if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.fillStyle = getComputedStyle(canvas).getPropertyValue("--brand");

      const scale = Math.min(width / BOARD.width, height / BOARD.height) * 0.95;
      const turn = time ? Math.sin(time / 900) * 0.45 : 0;
      const sin = Math.sin(turn);
      const cos = Math.cos(turn);
      const size = Math.max(1.2, 3.6 * scale);
      for (const [x, y, z] of points) {
        const depth = z * cos - x * sin;
        const perspective = 600 / (600 - depth);
        context.globalAlpha = Math.max(0.35, Math.min(1, 0.75 + depth / 130));
        context.fillRect(
          width / 2 + (x * cos + z * sin) * perspective * scale,
          height / 2 + y * perspective * scale,
          size,
          size,
        );
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (active && visible && !still) frame = requestAnimationFrame(loop);
      else draw(0);
    };

    const sizeObserver = new ResizeObserver(update);
    const viewObserver = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    });
    const themeObserver = new MutationObserver(update);
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
    };
  }, [figure, active, count, still]);

  return <canvas ref={ref} aria-hidden="true" className="block size-full" />;
}
