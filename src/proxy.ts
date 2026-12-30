import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";
import { OLD_HOST, SITE_HOST, SITE_URL } from "@/lib/site";

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (request.headers.get("host") === OLD_HOST) {
    const { pathname, search } = request.nextUrl;
    // Joined as text: resolved as a relative URL, a path like //host would leave the site.
    return NextResponse.redirect(`${SITE_URL}${pathname}${search}`, 301);
  }
  const response = localize(request);
  // The test site, or a local one must not show up in search engines.
  if (request.headers.get("host") !== SITE_HOST) {
    response.headers.set("X-Robots-Tag", "noindex");
  }
  return response;
}

export const config = {
  // Everything except internals and files with an extension.
  matcher: "/((?!_next|.*\\..*).*)",
};
