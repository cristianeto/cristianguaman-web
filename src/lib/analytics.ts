/** The only file that knows about Google Analytics. Nothing is loaded without permission. */
import { readDecision } from "@/lib/consent";
import { SITE_HOST } from "@/lib/site";

/**
 * The "G-" identifier of the property: public, so it goes here. While it is empty nothing is asked
 * or measured. The variable is for tests and for trying it locally.
 */
export const ANALYTICS_ID: string = process.env.NEXT_PUBLIC_GA_ID || "G-2HDCTK7L56";

type AnalyticsWindow = Window &
  Record<`ga-disable-${string}`, boolean> & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };

const analyticsWindow = () => window as unknown as AnalyticsWindow;

// Only the official address counts: not the test site, not a developer's machine.
const measuring = () =>
  ANALYTICS_ID !== "" && location.host === SITE_HOST && readDecision() === "accepted";

export function startAnalytics() {
  if (!measuring()) return;
  const page = analyticsWindow();
  page[`ga-disable-${ANALYTICS_ID}`] = false;
  if (page.gtag) return;

  const queue: unknown[] = (page.dataLayer ??= []);
  page.gtag = function gtag() {
    // Google reads the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  page.gtag("js", new Date());
  page.gtag("config", ANALYTICS_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
  document.head.append(script);
}

export function stopAnalytics() {
  if (!ANALYTICS_ID) return;
  analyticsWindow()[`ga-disable-${ANALYTICS_ID}`] = true;

  // Google sets its cookies on the widest domain it can, so every level is tried.
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, index) => `; domain=.${parts.slice(index).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

export function track(event: string, value?: string) {
  if (measuring()) analyticsWindow().gtag?.("event", event, value ? { value_name: value } : {});
}
