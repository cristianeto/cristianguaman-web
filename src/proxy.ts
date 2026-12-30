import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";
import { SITE_HOST } from "@/lib/site";

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = localize(request);
  // The test site, a local one or an old domain must not show up in search engines.
  if (request.headers.get("host") !== SITE_HOST) {
    response.headers.set("X-Robots-Tag", "noindex");
  }
  return response;
}

export const config = {
  // Everything except internals and files with an extension.
  matcher: "/((?!_next|.*\\..*).*)",
};
