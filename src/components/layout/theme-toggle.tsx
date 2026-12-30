"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const t = useTranslations("Header");
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon-lg"
      aria-label={t("theme")}
      className="tap-y bg-card hover:border-brand hover:text-brand size-9.5 rounded-full lg:size-11"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {/* Both icons are rendered and CSS picks one, so the server markup always matches. The one
          that appears fades in. */}
      <SunIcon className="motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-25 motion-safe:duration-300 hidden dark:block" />
      <MoonIcon className="motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-25 motion-safe:duration-300 dark:hidden" />
    </Button>
  );
}
