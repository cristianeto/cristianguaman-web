import { defineRouting } from "next-intl/routing";

/** Each language in its own words, so it is recognisable whatever the current one is. */
export const languageNames = { en: "English", es: "Español" } as const;

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "en",
  // The pages declare their languages with the official address; a header would repeat the host.
  alternateLinks: false,
  // A year, so the chosen language survives closing the browser.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});

export type Locale = (typeof routing.locales)[number];
