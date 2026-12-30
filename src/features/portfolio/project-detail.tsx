import { useTranslations } from "next-intl";

import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

/** Both audiences' versions; the page shows one. */
export function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations("Portfolio");

  if ("works" in project) {
    const list = (audience: "client" | "recruiter") => (
      <ul data-for={audience} className="text-muted-foreground space-y-3 text-[15px]">
        {project.works.map((work) => (
          <li key={work.years}>
            <span className="text-brand block font-mono text-xs">{work.years}</span>
            {(audience === "client" ? work.plain : work.description)[locale]}
          </li>
        ))}
      </ul>
    );
    return (
      <>
        {list("client")}
        {list("recruiter")}
      </>
    );
  }

  const line = (label: string, text: string) => (
    <p>
      <b className="text-brand font-medium">{label}:</b> {text}
    </p>
  );

  return (
    <div className="text-muted-foreground text-[15px]">
      {project.role && (
        <p className="text-foreground mb-2 font-mono text-xs">{project.role[locale]}</p>
      )}
      <div data-for="client">
        {line(t("before"), project.before[locale])}
        {line(t("after"), project.after[locale])}
      </div>
      <div data-for="recruiter">
        {line(t("problem"), project.problem[locale])}
        {line(t("solution"), project.solution[locale])}
        <ul className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border px-3 py-1">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {project.url && (
        <a
          href={project.url}
          data-track="project_visit"
          data-track-value={new URL(project.url).host}
          target="_blank"
          rel="noopener noreferrer"
          className="tap-y text-brand mt-4 inline-block underline underline-offset-4"
        >
          {t("visit", { site: new URL(project.url).host })} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
