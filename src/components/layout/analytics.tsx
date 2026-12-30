"use client";

import { useEffect } from "react";

import { startAnalytics, stopAnalytics, track } from "@/lib/analytics";
import { readDecision, watchConsent } from "@/lib/consent";

/**
 * Follows the visitor's decision and counts the clicks on anything marked with `data-track`, so
 * the components only say what they are and never who measures.
 */
export function Analytics() {
  useEffect(() => {
    const apply = () => (readDecision() === "accepted" ? startAnalytics() : stopAnalytics());
    const count = (event: MouseEvent) => {
      const target = (event.target as Element).closest<HTMLElement>("[data-track]");
      if (target) track(target.dataset.track!, target.dataset.trackValue);
    };

    startAnalytics();
    const unwatch = watchConsent(apply);
    document.addEventListener("click", count, true);
    return () => {
      unwatch();
      document.removeEventListener("click", count, true);
    };
  }, []);

  return null;
}
