"use client";

import { Dialog } from "@base-ui/react/dialog";
import { useTranslations } from "next-intl";

import { AudienceSwitch } from "@/components/layout/audience-switch";
import { cn } from "@/lib/utils";

import { NavLabel } from "./nav-label";
import { SECTIONS } from "./sections";
import { useActiveSection } from "./use-active-section";
import { useSectionHref } from "./use-section-href";

const ENTRIES = [...SECTIONS, "contact"] as const;

/** Below the width of the header links: a terminal that comes up from the bottom. */
export function MobileMenu() {
  const t = useTranslations("Header");
  const active = useActiveSection(ENTRIES);
  const sectionHref = useSectionHref();

  return (
    <Dialog.Root>
      <Dialog.Trigger
        data-menu-button
        aria-label={t("menu")}
        className="group tap-y press bg-card focus-visible:outline-brand flex size-9.5 items-center justify-center rounded-xl border outline-offset-2 focus-visible:outline-2 lg:size-11 xl:hidden"
      >
        {/* Three lines that become a cross. */}
        <span aria-hidden="true" className="relative block h-3 w-4">
          <span className="absolute top-0 left-0 h-0.5 w-full bg-current group-data-popup-open:translate-y-[5px] group-data-popup-open:rotate-45 motion-safe:transition-transform" />
          <span className="absolute top-[5px] left-0 h-0.5 w-full bg-current group-data-popup-open:opacity-0" />
          <span className="absolute top-2.5 left-0 h-0.5 w-full bg-current group-data-popup-open:-translate-y-[5px] group-data-popup-open:-rotate-45 motion-safe:transition-transform" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 xl:hidden" />
        <Dialog.Popup className="bg-card fixed inset-x-2.5 bottom-2.5 z-60 mx-auto max-h-[calc(100svh-6rem)] max-w-md overflow-y-auto rounded-2xl border font-mono shadow-[0_-20px_50px_-10px_rgb(0_0_0/0.45)] transition-[opacity,translate] duration-300 ease-out data-ending-style:translate-y-10 data-ending-style:opacity-0 data-starting-style:translate-y-10 data-starting-style:opacity-0 xl:hidden">
          <div className="text-muted-foreground flex items-center gap-1.5 border-b py-1 pr-1.5 pl-4 text-xs">
            <span aria-hidden="true" className="bg-border size-2.5 rounded-full" />
            <span aria-hidden="true" className="bg-border size-2.5 rounded-full" />
            <span aria-hidden="true" className="bg-brand size-2.5 rounded-full" />
            <Dialog.Title className="ml-1">menu.sh</Dialog.Title>
            <Dialog.Close
              aria-label={t("close")}
              className="focus-visible:outline-brand ml-auto flex size-10 items-center justify-center rounded-lg text-lg focus-visible:outline-2"
            >
              <span aria-hidden="true">×</span>
            </Dialog.Close>
          </div>
          <div className="px-4 pt-3 pb-4">
            <p aria-hidden="true" className="text-muted-foreground mb-1 text-xs">
              $ {t("command")}
            </p>
            <nav aria-label={t("sections")}>
              <ul>
                {ENTRIES.map((id) => (
                  <li key={id}>
                    {/* Closing on press lets the browser follow the link as usual. */}
                    <Dialog.Close
                      nativeButton={false}
                      render={({ children, ...props }) => (
                        <a {...props} href={sectionHref(id)}>
                          {children}
                        </a>
                      )}
                      role="link"
                      aria-current={id === active ? "location" : undefined}
                      className={cn(
                        "focus-visible:outline-brand flex min-h-11 items-center gap-3 rounded-md lowercase focus-visible:outline-2",
                        id === active && "text-brand font-bold",
                      )}
                    >
                      <span aria-hidden="true" className="text-brand">
                        {id === active ? "▸" : ">"}
                      </span>
                      <NavLabel id={id} />
                    </Dialog.Close>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-muted-foreground mt-3 mb-2 text-xs">{t("viewAs")}</p>
            <AudienceSwitch
              large
              className="font-sans [&_button]:px-4 [&_button]:py-2.5 [&_button]:text-sm [&_button]:whitespace-nowrap"
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
