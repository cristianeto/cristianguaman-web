"use client";

import { useMediaQuery } from "./use-media-query";

/** True on the server too, so the still version is what renders without JavaScript. */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}
