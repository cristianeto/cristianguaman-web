import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main
      id="content"
      className="bg-blueprint flex min-h-svh flex-1 flex-col items-center justify-center gap-5 px-5 pt-24 pb-16"
    >
      <h1 className="sr-only">{t("title")}</h1>
      <div className="bg-card w-full max-w-xl overflow-hidden rounded-2xl border font-mono text-sm">
        <div aria-hidden="true" className="flex gap-1.5 border-b p-3">
          <span className="bg-border size-2.5 rounded-full" />
          <span className="bg-border size-2.5 rounded-full" />
          <span className="bg-brand size-2.5 rounded-full" />
        </div>
        <div className="space-y-2 p-5">
          <p className="text-muted-foreground">
            <span className="text-brand">$</span> {t("command")}
          </p>
          <p>{t("error")}</p>
          <p aria-hidden="true">
            <span className="text-brand">$ ▌</span>
          </p>
        </div>
      </div>
      <Link
        href="/"
        className="press bg-primary text-primary-foreground focus-visible:outline-brand flex min-h-11 items-center rounded-full px-6 text-sm font-bold outline-offset-2 focus-visible:outline-2"
      >
        {t("home")}
      </Link>
    </main>
  );
}
