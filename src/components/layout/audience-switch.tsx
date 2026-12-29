"use client";

import { useTranslations } from "next-intl";
import { useEffect, useSyncExternalStore } from "react";

import {
  applyAudience,
  chooseAudience,
  readAudience,
  savedAudience,
  watchAudience,
  type Audience,
} from "@/lib/audience";
import { cn } from "@/lib/utils";

const OPTIONS: Audience[] = ["client", "recruiter"];

export function AudienceSwitch({
  large = false,
  className,
}: {
  large?: boolean;
  className?: string;
}) {
  const t = useTranslations("Audience");
  const audience = useSyncExternalStore(watchAudience, readAudience, () => "client" as const);

  // Changing language renders <html> again, without the attribute.
  useEffect(() => applyAudience(savedAudience()), []);

  return (
    <div
      role="group"
      aria-label={t("label")}
      data-audience-switch
      className={cn("bg-card inline-flex gap-1 rounded-full border p-1", className)}
    >
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={audience === option}
          onClick={() => chooseAudience(option)}
          className={cn(
            "aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:outline-brand rounded-full font-medium focus-visible:outline-2",
            large ? "px-5 py-2.5 text-base" : "px-3 py-1 text-xs",
          )}
        >
          {large ? t(`${option}.long`) : t(`${option}.short`)}
        </button>
      ))}
    </div>
  );
}
