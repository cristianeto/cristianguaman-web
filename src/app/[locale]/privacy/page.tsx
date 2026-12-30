import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { Privacy } from "@/features/privacy/privacy";
import { routing } from "@/i18n/routing";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("Privacy");

  return {
    title: t("title"),
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: Object.fromEntries(routing.locales.map((other) => [other, `/${other}/privacy`])),
    },
  };
}

export default function PrivacyPage() {
  return <Privacy />;
}
