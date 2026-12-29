import { useLocale, useTranslations } from "next-intl";

import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

import { ProjectList } from "./project-list";

export function Portfolio() {
  const t = useTranslations("Portfolio");
  const locale = useLocale() as Locale;

  return (
    <ProjectList
      projects={projects}
      locale={locale}
      heading={
        <>
          <p className="text-brand mb-3 font-mono text-[13px] tracking-[0.14em] uppercase">
            {t("kicker")}
          </p>
          <h2 className="mb-6 text-[clamp(34px,4.2vw,62px)] leading-none font-bold tracking-[-0.035em]">
            {t("title")}
          </h2>
        </>
      }
    />
  );
}
