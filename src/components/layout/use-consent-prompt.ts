"use client";

import { useSyncExternalStore } from "react";

import { ANALYTICS_ID } from "@/lib/analytics";
import { readPrompt, watchConsent } from "@/lib/consent";

/** Whether the question about measuring is on screen. */
export function useConsentPrompt() {
  const asking = useSyncExternalStore(watchConsent, readPrompt, () => false);
  return ANALYTICS_ID !== "" && asking;
}
