import { useTranslations } from "next-intl";

import { StageSection } from "@/components/motion/stage-section";
import { profile } from "@/content/profile";

import { Terminal } from "./terminal";

const TERMINAL_ENTRIES = ["help", "when", "delivers"] as const;

export function Hero() {
  const t = useTranslations("Hero");
  const entries = TERMINAL_ENTRIES.map((key) => ({
    command: t(`terminal.${key}.command`),
    answer: t(`terminal.${key}.answer`),
  }));

  return (
    // On narrow screens the text sits below the portrait and covers it while scrolling.
    <StageSection
      figure="person"
      className="max-lg:to-background max-lg:via-background relative flex min-h-svh flex-col justify-center px-[clamp(16px,5vw,72px)] pb-20 max-lg:bg-linear-to-b max-lg:from-transparent max-lg:from-[36svh] max-lg:via-[47svh] max-lg:pt-[46svh] lg:w-[52vw] lg:pt-24 lg:pr-0"
    >
      <div className="motion-safe:animate-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700">
        <p className="text-brand mb-4 font-mono text-[13px] tracking-[0.14em] uppercase">
          {t("hello")}
        </p>
        <h1 className="text-[clamp(46px,14vw,58px)] leading-[0.92] font-bold tracking-[-0.045em] sm:text-[clamp(58px,6.4vw,104px)]">
          {profile.firstName} <br />
          {profile.lastName}
          <span className="text-brand block">{t("role")}</span>
        </h1>
        <p className="text-muted-foreground mt-4 font-mono text-[clamp(14px,1.35vw,19px)] leading-snug font-medium">
          {t("ai")}
        </p>
        <p className="text-muted-foreground mt-6 max-w-[44ch] text-[clamp(17px,1.4vw,21px)]">
          {t.rich("lead", {
            strong: (chunks) => <strong className="text-foreground font-medium">{chunks}</strong>,
          })}
        </p>
        <Terminal entries={entries} />
      </div>
    </StageSection>
  );
}
