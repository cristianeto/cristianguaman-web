"use client";

import { audienceScript } from "@/lib/audience";

export function AudienceScript() {
  return (
    <script
      // Only the server-rendered tag runs; React must not try to run it again in the browser.
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: audienceScript }}
    />
  );
}
