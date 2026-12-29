import { useTranslations } from "next-intl";

import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

export function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations("Portfolio");

  return (
    <div className="text-muted-foreground pb-5 pl-3.5 text-[15px]">
      {"works" in project ? (
        <ul className="space-y-3">
          {project.works.map(({ years, description }) => (
            <li key={years}>
              <span className="text-brand block font-mono text-xs">{years}</span>
              {description[locale]}
            </li>
          ))}
        </ul>
      ) : (
        <>
          {project.role && (
            <p className="text-foreground mb-2 font-mono text-xs">{project.role[locale]}</p>
          )}
          <p>
            <b className="text-brand font-medium">{t("problem")}:</b> {project.problem[locale]}
          </p>
          <p>
            <b className="text-brand font-medium">{t("solution")}:</b> {project.solution[locale]}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full border px-3 py-1">
                {tag}
              </li>
            ))}
          </ul>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand mt-4 inline-block underline underline-offset-4"
            >
              {t("visit", { site: new URL(project.url).host })} <span aria-hidden="true">↗</span>
            </a>
          )}
        </>
      )}
    </div>
  );
}
