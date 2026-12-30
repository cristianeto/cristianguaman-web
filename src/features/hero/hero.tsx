import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { AudienceSwitch } from "@/components/layout/audience-switch";
import { profile } from "@/content/profile";

import { Terminal } from "./terminal";

const CLIENT_ENTRIES = ["help", "when", "delivers"] as const;
const RECRUITER_ENTRIES = ["stack", "experience"] as const;

export function Hero() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const rich = {
    strong: (chunks: ReactNode) => (
      <strong className="text-foreground font-medium">{chunks}</strong>
    ),
  };
  const versions = [
    {
      audience: "client",
      lead: t.rich("lead", rich),
      entries: CLIENT_ENTRIES.map((key) => ({
        command: t(`terminal.${key}.command`),
        answer: t(`terminal.${key}.answer`),
      })),
    },
    {
      audience: "recruiter",
      lead: t.rich("recruiterLead", rich),
      entries: RECRUITER_ENTRIES.map((key) => ({
        command: t(`recruiterTerminal.${key}.command`),
        answer: t(`recruiterTerminal.${key}.answer`),
      })),
    },
  ];

  return (
    // On narrow screens the text sits below the portrait and covers it while scrolling.
    <section className="max-lg:to-background max-lg:via-background relative flex min-h-svh flex-col justify-center px-[clamp(16px,5vw,72px)] pb-20 max-lg:bg-linear-to-b max-lg:from-transparent max-lg:from-[36svh] max-lg:via-[47svh] max-lg:pt-[46svh] lg:w-[52vw] lg:pt-24 lg:pr-0">
      {/* A column, so that a phone can show the audience buttons before the longer text. */}
      <div className="enter-stagger flex flex-col">
        <p className="text-brand mb-4 font-mono text-[13px] tracking-[0.14em] uppercase short:mb-2">
          {t("hello")}
        </p>
        <h1 className="text-[clamp(46px,14vw,58px)] leading-[0.92] font-bold tracking-[-0.045em] sm:text-[clamp(58px,6.4vw,104px)] short:text-[clamp(38px,11.5vw,46px)]">
          {profile.firstName} <br />
          {profile.lastName}
          <span className="text-brand block">{t("role")}</span>
        </h1>
        <p className="text-muted-foreground mt-4 font-mono text-[clamp(14px,1.35vw,19px)] leading-snug font-medium short:mt-2.5">
          {t("ai")}
        </p>
        {versions.map(({ audience, lead }) => (
          <p
            key={audience}
            data-for={audience}
            className="text-muted-foreground mt-6 max-w-[44ch] text-[clamp(17px,1.4vw,21px)] max-sm:order-1"
          >
            {lead}
          </p>
        ))}
        <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:mt-5 short:mt-3">
          <AudienceSwitch large />
          <a
            data-for="recruiter"
            href={`/cv/cristian-guaman-cv-${locale}.pdf`}
            download
            data-track="cv_download"
            data-track-value={locale}
            className="press border-brand text-brand hover:bg-muted focus-visible:outline-brand inline-flex items-center gap-2 rounded-full border px-5 py-3 font-medium focus-visible:outline-2"
          >
            <span aria-hidden="true">↓</span>
            {t("cv")}
          </a>
        </div>
        {versions.map(({ audience, entries }) => (
          <div key={audience} data-for={audience} className="max-sm:order-2">
            <Terminal entries={entries} />
          </div>
        ))}
      </div>
    </section>
  );
}
