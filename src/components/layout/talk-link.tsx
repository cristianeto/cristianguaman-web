"use client";

import { useTranslations } from "next-intl";

import { useSectionHref } from "./use-section-href";

export function TalkLink() {
  const t = useTranslations("Header");
  const sectionHref = useSectionHref();

  return (
    <a
      href={sectionHref("contact")}
      data-track="talk"
      className="tap-y press bg-primary text-primary-foreground focus-visible:outline-brand rounded-full px-3 py-2 text-sm font-bold lg:flex lg:h-11 lg:items-center lg:px-6 lg:text-[15px] whitespace-nowrap outline-offset-2 focus-visible:outline-2 max-[359px]:hidden sm:px-4"
    >
      {t("talk")}
    </a>
  );
}
