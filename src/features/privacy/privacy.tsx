import { useTranslations } from "next-intl";

import { profile } from "@/content/profile";
import { Link } from "@/i18n/navigation";

type Block = { title: string; paragraphs: string[] };

export function Privacy() {
  const t = useTranslations("Privacy");
  const blocks = t.raw("blocks") as Block[];

  return (
    <main id="content" className="mx-auto w-full max-w-2xl flex-1 px-5 pt-32 pb-16">
      <h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
      <p className="text-muted-foreground mt-2 font-mono text-sm">{t("updated")}</p>
      {blocks.map((block) => (
        <section key={block.title} className="mt-8">
          <h2 className="mb-2 text-xl font-bold">{block.title}</h2>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-muted-foreground mt-2">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <p className="mt-8 flex flex-wrap gap-6 font-mono text-sm">
        <a href={`mailto:${profile.email}`} className="text-brand underline">
          {profile.email}
        </a>
        <Link href="/" className="underline">
          {t("back")}
        </Link>
      </p>
    </main>
  );
}
