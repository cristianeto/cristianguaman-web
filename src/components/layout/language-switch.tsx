"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { languageNames, routing } from "@/i18n/routing";

export function LanguageSwitch() {
  const t = useTranslations("Header");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="border-border bg-card flex rounded-full border p-0.5 font-mono text-xs"
    >
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className="text-muted-foreground aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground rounded-full px-2.5 py-1.5 uppercase aria-[current=true]:font-semibold"
        >
          {locale}
          {/* Keeps the visible code in the name and adds what it means. */}
          <span className="sr-only"> · {languageNames[locale]}</span>
        </Link>
      ))}
    </div>
  );
}
