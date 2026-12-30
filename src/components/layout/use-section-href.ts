"use client";

import { useLocale } from "next-intl";

import { usePathname } from "@/i18n/navigation";

/** A link to a section of the home page: a plain anchor there, the way back to it elsewhere. */
export function useSectionHref() {
  const locale = useLocale();
  const atHome = usePathname() === "/";
  return (id: string) => (atHome ? `#${id}` : `/${locale}#${id}`);
}
