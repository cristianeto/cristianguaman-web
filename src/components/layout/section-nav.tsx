"use client";

import { useTranslations } from "next-intl";

import { NavLabel } from "./nav-label";
import { SECTIONS } from "./sections";
import { useActiveSection } from "./use-active-section";

/** The links of a wide header, with the section being read underlined. */
export function SectionNav() {
  const t = useTranslations("Header");
  const active = useActiveSection(SECTIONS);

  return (
    // Narrower screens have no room for them: they use the menu.
    <nav aria-label={t("sections")} className="ml-10 hidden gap-7 text-[15px] font-medium xl:flex">
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === active ? "location" : undefined}
          className="tap-y hover:text-brand aria-[current=location]:text-brand aria-[current=location]:underline aria-[current=location]:decoration-2 aria-[current=location]:underline-offset-8"
        >
          <NavLabel id={id} />
        </a>
      ))}
    </nav>
  );
}
