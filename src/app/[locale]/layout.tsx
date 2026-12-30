import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

import { AudienceScript } from "@/components/layout/audience-script";
import { BackToTop } from "@/components/layout/back-to-top";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { routing } from "@/i18n/routing";

import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetBrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("title"), description: t("description") };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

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
            <SiteHeader />
            {children}
            <SiteFooter />
            <BackToTop />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
