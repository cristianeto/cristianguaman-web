import { useTranslations } from "next-intl";

import { AudienceSwitch } from "@/components/layout/audience-switch";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { profile } from "@/content/profile";
import { Link } from "@/i18n/navigation";

export function SiteHeader() {
  const t = useTranslations("Header");

  return (
    <header className="from-background via-background/90 fixed inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-y-2 bg-linear-to-b to-transparent px-[clamp(12px,5vw,72px)] py-4">
      <Link href="/" className="font-mono font-semibold">
        <span aria-hidden="true">
          {profile.mark}
          <span className="text-brand">_</span>
        </span>
        <span className="sr-only">{t("home")}</span>
      </Link>
      {/* On a phone it takes a line of its own. */}
      <div className="order-last flex w-full justify-center sm:order-none sm:mr-2.5 sm:ml-auto sm:w-auto">
        <AudienceSwitch />
      </div>
      <div className="flex items-center gap-2.5">
        <LanguageSwitch />
        <ThemeToggle />
      </div>
    </header>
  );
}
