/**
 * The official address of the site, the only one search engines may index.
 * Changing domain means changing this line (see docs/produccion.md).
 */
export const SITE_URL = "https://cristianguaman.dev";

export const SITE_HOST = new URL(SITE_URL).host;

/** The first address of the site; links to it are still around. */
export const OLD_HOST = "web.cristianguaman.workers.dev";
