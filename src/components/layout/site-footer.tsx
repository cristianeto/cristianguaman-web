import { useTranslations } from "next-intl";

import { profile } from "@/content/profile";

export function SiteFooter() {
  const t = useTranslations("Footer");
  const links = [...profile.socialLinks, { label: t("source"), url: profile.repositoryUrl }];

  return (
    <footer className="border-border text-muted-foreground flex flex-wrap justify-between gap-4 border-t px-[clamp(16px,5vw,72px)] pt-8 pb-24 text-sm">
      <p className="font-mono">
        © {new Date().getFullYear()} {profile.name} · {t("role")}
      </p>
      <ul className="flex flex-wrap gap-6">
        {links.map(({ label, url }) => (
          <li key={url}>
            <a href={url} className="tap-y text-foreground hover:text-brand">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
