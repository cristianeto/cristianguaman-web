import { useLocale, useTranslations } from "next-intl";

import { education, jobs } from "@/content/experience";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

import { Timeline } from "./timeline";

const KICKER = "text-brand mb-3 font-mono text-[13px] tracking-[0.14em] uppercase";
const CARD = "bg-card rounded-2xl border px-4 py-3.5 text-sm";

export function About() {
  const t = useTranslations("About");
  const locale = useLocale() as Locale;

  return (
    <section id="about" className="relative px-[clamp(16px,5vw,72px)] py-16">
      {/* Side by side on a desktop, so the introduction does not leave half the screen empty. */}
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-10">
        <div>
          <p className={KICKER}>{t("kicker")}</p>
          <h2 className="text-[clamp(34px,4.2vw,62px)] leading-none font-bold tracking-[-0.035em]">
            {t("title")}
          </h2>
        </div>
        <div>
          <p className="text-muted-foreground max-w-[34ch] text-[clamp(18px,1.6vw,23px)]">
            {t("bio")}
          </p>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="press hover:border-brand mt-5 inline-block rounded-full border px-5 py-2.5"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div data-for="recruiter" className="mt-10">
        <p className={KICKER}>{t("experience")}</p>
        <Timeline jobs={jobs} locale={locale} />
        <p className={`${KICKER} mt-8 lg:mt-4`}>{t("education")}</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {education.map(({ id, year, title }) => (
            <li key={id} className={CARD}>
              <b className="text-brand mb-1 block font-mono text-xs">{year}</b>
              {title[locale]}
            </li>
          ))}
          <li className={CARD}>
            <b className="text-brand mb-1 block font-mono text-xs">{t("languages.label")}</b>
            {t("languages.list")}
          </li>
        </ul>
      </div>
    </section>
  );
}
