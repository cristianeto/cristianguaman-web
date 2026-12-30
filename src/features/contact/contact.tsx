import { useTranslations } from "next-intl";

import { profile } from "@/content/profile";

import { ContactForm } from "./contact-form";

const AUDIENCES = ["client", "recruiter"] as const;

export function Contact() {
  const t = useTranslations("Contact");
  const links = [
    { label: profile.email, url: `mailto:${profile.email}`, external: false },
    ...profile.socialLinks.map((link) => ({ ...link, external: true })),
  ];

  return (
    <section
      id="contact"
      className="border-brand relative grid gap-9 border-t-2 px-[clamp(16px,5vw,72px)] py-16 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16"
    >
      <div>
        <p className="text-brand mb-3 font-mono text-[13px] tracking-[0.14em] uppercase">
          {t("kicker")}
        </p>
        {AUDIENCES.map((audience) => (
          <div key={audience} data-for={audience}>
            <h2 className="mb-4 text-[clamp(34px,4.6vw,68px)] leading-none font-bold tracking-[-0.04em]">
              {t(`${audience}.title`)}
            </h2>
            <p className="text-muted-foreground max-w-[40ch] text-lg">{t(`${audience}.lead`)}</p>
          </div>
        ))}
        <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-5 font-mono text-sm">
          {links.map(({ label, url, external }) => (
            <li key={url}>
              <a
                href={url}
                data-track="contact_link"
                data-track-value={external ? label : "email"}
                {...(external && { target: "_blank", rel: "noreferrer" })}
                className="tap-y border-brand hover:text-brand border-b pb-0.5 break-all"
              >
                {label}
                {external && <span aria-hidden="true"> ↗</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm email={profile.email} />
    </section>
  );
}
