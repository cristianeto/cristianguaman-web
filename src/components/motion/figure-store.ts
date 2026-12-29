import type { ShapeName } from "./shapes";

// Which figure the particles form. Sections set it and the canvas listens, so neither has
// to know about the other.
let figure: ShapeName = "person";
const listeners = new Set<(figure: ShapeName) => void>();

export function showFigure(next: ShapeName) {
  if (next === figure) return;
  figure = next;
  listeners.forEach((listener) => listener(figure));
}

/** Calls the listener with the current figure and on every change. Returns the teardown. */
export function watchFigure(listener: (figure: ShapeName) => void) {
  listeners.add(listener);
  listener(figure);
  return () => {
    listeners.delete(listener);
  };
}
