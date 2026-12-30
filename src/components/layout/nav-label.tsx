import { useTranslations } from "next-intl";

/** The words a section shows on the page, which for one of them depend on the audience. */
export function NavLabel({ id }: { id: string }) {
  const t = useTranslations("Header.nav");

  if (id !== "services") return t(id);
  return (
    <>
      <span data-for="client">{t("services")}</span>
      <span data-for="recruiter">{t("skills")}</span>
    </>
  );
}
