import { useTranslations } from "next-intl";

import { AudienceSwitch } from "@/components/layout/audience-switch";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { profile } from "@/content/profile";
import { Link } from "@/i18n/navigation";

/** The sections of the home page, in the order they appear. */
const SECTIONS = ["work", "services", "process", "about"] as const;

export function SiteHeader() {
  const t = useTranslations("Header");

  return (
    <header className="bg-background/90 fixed inset-x-0 top-0 z-50 flex backdrop-blur-md items-center justify-between border-b px-[clamp(12px,5vw,72px)] py-4">
      <Link href="/#top" className="tap-y font-mono font-semibold">
        <span aria-hidden="true">
          {profile.mark}
          <span className="text-brand">_</span>
        </span>
        <span className="sr-only">{t("home")}</span>
      </Link>
      {/* Narrower screens have no room for them next to the audience switch. */}
      <nav
        aria-label={t("sections")}
        className="ml-10 hidden gap-7 text-[15px] font-medium xl:flex"
      >
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} className="hover:text-brand">
            {t(`nav.${id}`)}
          </a>
        ))}
      </nav>
      {/* A phone has no room for it in one line: there, the one in the hero does the job. */}
      <div className="hidden sm:mr-2.5 sm:ml-auto sm:flex">
        <AudienceSwitch />
      </div>
      <div className="flex items-center gap-2.5">
        <LanguageSwitch />
        <ThemeToggle />
        <a
          href="#contact"
          className="tap-y press bg-primary text-primary-foreground focus-visible:outline-brand rounded-full px-3 py-2 text-sm font-bold lg:flex lg:h-11 lg:items-center lg:px-6 lg:text-[15px] whitespace-nowrap outline-offset-2 focus-visible:outline-2 max-[359px]:hidden sm:px-4"
        >
          {t("talk")}
        </a>
      </div>
    </header>
  );
}
