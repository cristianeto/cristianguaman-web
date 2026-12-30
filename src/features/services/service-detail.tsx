import type { Service } from "@/content/services";
import type { Locale } from "@/i18n/routing";

export function ServiceDetail({ service, locale }: { service: Service; locale: Locale }) {
  return (
    <>
      <p className="mb-2 text-2xl leading-tight font-bold tracking-[-0.02em]">
        {service.title[locale]}
      </p>
      <p className="text-muted-foreground mb-3 text-[15px]">{service.lead[locale]}</p>
      <ul className="text-[15px]">
        {service.items.map((item) => (
          <li key={item.en} className="before:text-brand border-t py-1.5 before:content-['→_']">
            {item[locale]}
          </li>
        ))}
      </ul>
      <ul className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] empty:hidden">
        {service.tags.map((tag) => (
          <li key={tag.en} className="rounded-full border px-2.5 py-0.5">
            {tag[locale]}
          </li>
        ))}
      </ul>
    </>
  );
}
