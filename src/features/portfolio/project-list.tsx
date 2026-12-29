"use client";

import { useState, type ReactNode } from "react";

import { StageSection } from "@/components/motion/stage-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

import { ProjectDetail } from "./project-detail";

type Props = { projects: Project[]; locale: Locale; heading: ReactNode };

export function ProjectList({ projects, locale, heading }: Props) {
  const [open, setOpen] = useState([projects[0].id]);
  // The figure stays on the last one opened, also when every entry is closed.
  const [figure, setFigure] = useState(projects[0].figure);

  const change = (value: string[]) => {
    setOpen(value);
    const project = projects.find(({ id }) => id === value[0]);
    if (project) setFigure(project.figure);
  };

  return (
    // On narrow screens the text sits below the figure and covers it while scrolling.
    <StageSection
      figure={figure}
      id="work"
      className="max-lg:to-background max-lg:via-background relative flex min-h-svh flex-col justify-center px-[clamp(16px,5vw,72px)] pb-20 max-lg:bg-linear-to-b max-lg:from-transparent max-lg:from-[36svh] max-lg:via-[47svh] max-lg:pt-[46svh] lg:w-[52vw] lg:pt-24 lg:pr-0"
    >
      {heading}
      {/* Without JavaScript nothing can be opened, so everything is shown. */}
      <noscript>
        {/* Same layer as Tailwind's rule for [hidden], so that this one wins. */}
        <style>{`@layer base { [data-slot="accordion-content"] { display: block !important; } }`}</style>
      </noscript>
      <Accordion value={open} onValueChange={(value) => change(value as string[])}>
        {projects.map((project) => (
          <AccordionItem key={project.id} value={project.id}>
            <AccordionTrigger className="text-muted-foreground hover:text-foreground aria-expanded:text-foreground aria-expanded:before:bg-brand flex-wrap items-baseline justify-between gap-x-4 py-4 text-[clamp(22px,2.8vw,42px)] leading-tight font-bold tracking-[-0.03em] aria-expanded:pl-3.5 aria-expanded:before:absolute aria-expanded:before:top-1/2 aria-expanded:before:left-0 aria-expanded:before:h-7 aria-expanded:before:w-1 aria-expanded:before:-translate-y-1/2">
              {project.name[locale]}
              <span className="font-mono text-xs font-normal tracking-normal">
                {project.kind[locale]}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <ProjectDetail project={project} locale={locale} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </StageSection>
  );
}
