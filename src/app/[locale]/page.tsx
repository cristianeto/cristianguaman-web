import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { ParticleStage } from "@/components/motion/particle-stage";
import { About } from "@/features/about/about";
import { Contact } from "@/features/contact/contact";
import { Hero } from "@/features/hero/hero";
import { Portfolio } from "@/features/portfolio/portfolio";
import { Process } from "@/features/services/process";
import { Services } from "@/features/services/services";
import { profile } from "@/content/profile";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

/** Here and not in the layout: the 404 page must not claim to be the home page. */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("Meta");
  const url = `/${locale}`;
  const image = { url: `/og/${locale}.png`, width: 1200, height: 630, alt: t("imageAlt") };

  return {
    alternates: {
      canonical: url,
      languages: Object.fromEntries(routing.locales.map((other) => [other, `/${other}`])),
    },
    openGraph: {
      type: "website",
      url,
      locale,
      siteName: profile.name,
      title: t("title"),
      description: t("description"),
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function Home() {
  const t = await getTranslations("Hero");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: t("role"),
    url: SITE_URL,
    sameAs: profile.socialLinks.map((link) => link.url),
  };

  return (
    <main id="content" className="bg-blueprint relative flex-1">
      {/* The stage stays with the hero and leaves the screen with it. */}
      <div className="relative">
        <ParticleStage />
        <Hero />
      </div>
      <Portfolio />
      <Services />
      <Process />
      <About />
      <Contact />
      {/* Who the page belongs to, for search engines. "<" is escaped so no text can close the tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
