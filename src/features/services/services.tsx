import { useLocale, useTranslations } from "next-intl";

import { clientServices, recruiterSkills } from "@/content/services";
import type { Locale } from "@/i18n/routing";

import { ServicePanels } from "./service-panels";

export function Services() {
  const t = useTranslations("Services");
  const locale = useLocale() as Locale;
  const versions = [
    { audience: "client", list: clientServices, kicker: t("kicker"), title: t("title") },
    {
      audience: "recruiter",
      list: recruiterSkills,
      kicker: t("skills.kicker"),
      title: t("skills.title"),
    },
  ];

  return (
    <section
      id="services"
      className="border-brand relative border-y-2 px-[clamp(16px,5vw,72px)] py-12"
    >
      {versions.map(({ audience, list, kicker, title }) => (
        <div key={audience} data-for={audience}>
          <ServicePanels
            services={list}
            locale={locale}
            labels={{ pause: t("pause"), resume: t("resume") }}
            heading={
              <div>
                <p className="text-brand mb-3 font-mono text-[13px] tracking-[0.14em] uppercase">
                  {kicker}
                </p>
                <h2 className="text-[clamp(34px,4.2vw,62px)] leading-none font-bold tracking-[-0.035em]">
                  {title}
                </h2>
              </div>
            }
          />
          {audience === "client" && <p className="text-muted-foreground mt-5">{t("also")}</p>}
        </div>
      ))}
    </section>
  );
}
