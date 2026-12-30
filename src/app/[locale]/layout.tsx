import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

import { Analytics } from "@/components/layout/analytics";
import { AudienceScript } from "@/components/layout/audience-script";
import { BackToTop } from "@/components/layout/back-to-top";
import { ConsentBanner } from "@/components/layout/consent-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetBrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { metadataBase: new URL(SITE_URL), title: t("title"), description: t("description") };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("Header");

  return (
    // "dark" is the default without JavaScript; next-themes swaps it before the first paint.
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
      // Lets Next skip the smooth scroll when it changes route (changing language).
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col">
        <AudienceScript />
        <ThemeProvider>
          <NextIntlClientProvider>
            <a
              href="#content"
              className="bg-primary text-primary-foreground sr-only z-70 rounded-full font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
            >
              {t("skip")}
            </a>
            {/* Early in the page, so the keyboard reaches the question first. */}
            <ConsentBanner />
            <Analytics />
            <SiteHeader />
            {children}
            <SiteFooter />
            <BackToTop />
            {/* The menu needs JavaScript; without it the page is read by scrolling. */}
            <noscript>
              <style>{"[data-menu-button] { display: none !important; }"}</style>
            </noscript>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
