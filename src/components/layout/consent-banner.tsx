"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { decide, type Decision } from "@/lib/consent";

import { useConsentPrompt } from "./use-consent-prompt";

const CHOICES: { decision: Decision; label: "reject" | "accept" }[] = [
  { decision: "rejected", label: "reject" },
  { decision: "accepted", label: "accept" },
];

/**
 * Asks before measuring: a terminal card in the colours of the other theme, so it is not missed.
 * Both answers look the same.
 */
export function ConsentBanner() {
  const t = useTranslations("Consent");
  if (!useConsentPrompt()) return null;

  return (
    <section
      aria-label={t("label")}
      className="theme-inverse bg-background text-foreground fixed right-3 bottom-3 left-3 z-40 overflow-hidden rounded-2xl border font-mono text-[13px] shadow-[0_12px_40px_rgb(0_0_0/0.35)] sm:right-4 sm:bottom-4 sm:left-auto sm:w-105"
    >
      <div
        aria-hidden="true"
        className="text-muted-foreground flex items-center gap-1.5 border-b px-4 py-2 text-[11px] short:hidden"
      >
        <span className="bg-border size-2.5 rounded-full" />
        <span className="bg-border size-2.5 rounded-full" />
        <span className="bg-brand size-2.5 rounded-full" />
        <span className="ml-1">analytics.sh</span>
      </div>
      <div className="p-3.5 short:p-3">
        <p className="mb-3 leading-snug short:mb-2 short:text-xs">
          <span aria-hidden="true" className="text-brand">
            ${" "}
          </span>
          {t("text")}{" "}
          <Link href="/privacy" className="text-brand underline">
            {t("privacy")}
          </Link>
        </p>
        <div className="flex gap-2 font-sans">
          {CHOICES.map(({ decision, label }) => (
            <button
              key={decision}
              type="button"
              onClick={() => decide(decision)}
              className="press border-brand hover:bg-muted focus-visible:outline-brand min-h-10 flex-1 rounded-full border px-4 text-sm font-bold outline-offset-2 focus-visible:outline-2"
            >
              {t(label)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
