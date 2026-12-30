"use client";

import { useTranslations } from "next-intl";

import { ANALYTICS_ID } from "@/lib/analytics";
import { reopenPrompt } from "@/lib/consent";

/** Brings the question back, to change the answer. */
export function CookieSettings() {
  const t = useTranslations("Footer");
  if (!ANALYTICS_ID) return null;

  return (
    <button type="button" onClick={reopenPrompt} className="tap-y text-foreground hover:text-brand">
      {t("cookies")}
    </button>
  );
}
