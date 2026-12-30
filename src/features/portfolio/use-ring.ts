"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Radians the ring turns per millisecond: one lap in about half a minute. */
const SPEED = 0.00022;

/**
 * Where a card sits on the ring. Only transform and opacity change while it turns. Cards stay
 * opaque, so the ones behind never show through: --shade dims them with a layer of their own.
 */
export function placement(angle: number, index: number, count: number): CSSProperties {
  const a = angle + (index * 2 * Math.PI) / count;
  const near = (Math.cos(a) + 1) / 2;
  return {
    transform: `translateX(calc(var(--ring) * ${Math.sin(a).toFixed(4)})) scale(${(0.62 + 0.38 * near).toFixed(4)})`,
    "--shade": (0.7 * (1 - near)).toFixed(3),
    zIndex: Math.round(near * 100),
  } as CSSProperties;
}

/**
 * Turns the cards marked with data-card inside the returned ref. While `turning` it spins;
 * `bring` sends one card to the front.
 */
export function useRing(count: number, turning: boolean, still: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const [front, setFront] = useState(0);
  const [wanted, setWanted] = useState(0);
  const step = (2 * Math.PI) / count;

  const bring = (index: number) => {
    const goal = -index * step;
    // The shortest way round from where the ring is now.
    const turn = Math.atan2(Math.sin(goal - angle.current), Math.cos(goal - angle.current));
    target.current = angle.current + turn;
    setWanted((n) => n + 1);
  };

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const loop = (time: number) => {
      const elapsed = last ? Math.min(50, time - last) : 0;
      last = time;
      if (target.current !== null) {
        const rest = target.current - angle.current;
        const done = still || Math.abs(rest) < 0.002;
        angle.current = done ? target.current : angle.current + rest * 0.12;
        if (done) target.current = null;
      } else if (turning) {
        angle.current -= elapsed * SPEED;
      }
      ref.current?.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
        const { "--shade": shade, ...style } = placement(angle.current, i, count) as Record<
          string,
          string | number
        >;
        Object.assign(card.style, style);
        card.style.setProperty("--shade", String(shade));
      });
      setFront((((Math.round(-angle.current / step) % count) + count) % count) | 0);
      if (turning || target.current !== null) frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [count, step, turning, still, wanted]);

  return { ref, front, bring };
}
