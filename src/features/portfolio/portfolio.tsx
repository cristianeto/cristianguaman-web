import { useLocale, useTranslations } from "next-intl";

import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

import { ProjectCarousel } from "./project-carousel";

export function Portfolio() {
  const t = useTranslations("Portfolio");
  const locale = useLocale() as Locale;

  return (
    <section id="work" className="relative px-[clamp(16px,5vw,72px)] py-16">
      <ProjectCarousel
        projects={projects}
        locale={locale}
        labels={{ pause: t("pause"), resume: t("resume") }}
        heading={
          <div>
            <p className="text-brand mb-3 font-mono text-[13px] tracking-[0.14em] uppercase">
              {t("kicker")}
            </p>
            <h2 className="text-[clamp(34px,4.2vw,62px)] leading-none font-bold tracking-[-0.035em]">
              {t("title")}
            </h2>
          </div>
        }
      />
    </section>
  );
}
