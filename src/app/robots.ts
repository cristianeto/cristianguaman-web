import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/** Other addresses serve this file too: there, the noindex header of proxy.ts is what counts. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
