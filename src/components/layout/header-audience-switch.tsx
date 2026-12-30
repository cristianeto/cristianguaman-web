"use client";

import { useEffect, useState } from "react";

import { AudienceSwitch } from "@/components/layout/audience-switch";
import { cn } from "@/lib/utils";

/** The switch of the header. It shows once the one in the page is out of sight, never both. */
export function HeaderAudienceSwitch() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const inPage = document.querySelector("main [data-audience-switch]");
    const observer = new IntersectionObserver(
      (entries) => setShown(!entries[entries.length - 1].isIntersecting),
      // What is under the fixed header is out of sight too.
      { rootMargin: "-77px 0px 0px 0px" },
    );
    if (inPage) observer.observe(inPage);
    return () => observer.disconnect();
  }, []);

  return (
    // Hidden, it keeps its room, so nothing in the header moves when it appears.
    <AudienceSwitch
      className={cn(
        "motion-safe:transition-[opacity,visibility] motion-safe:duration-300",
        !shown && "invisible opacity-0",
      )}
    />
  );
}
