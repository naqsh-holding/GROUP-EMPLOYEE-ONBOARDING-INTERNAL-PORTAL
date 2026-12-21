"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export function LanguageSwitcher({
  className,
  surface = "default",
}: {
  className?: string;
  surface?: "default" | "media";
}) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Common");

  function switchTo(nextLocale: "en" | "ar") {
    if (nextLocale === locale) {
      return;
    }

    router.replace(pathname, { locale: nextLocale });
  }

  const isMedia = surface === "media";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border p-0.5",
        isMedia
          ? "border-white/35 bg-transparent"
          : "border-border bg-card",
        className,
      )}
      role="group"
      aria-label={t("language")}
    >
      <Button
        type="button"
        size="xs"
        variant={locale === "en" ? "secondary" : "ghost"}
        className={cn(
          "rounded-full px-2.5 shadow-none",
          isMedia &&
            (locale === "en"
              ? "bg-neutral-950 text-white hover:bg-neutral-900 hover:text-white"
              : "bg-transparent text-neutral-950 hover:bg-black/10 hover:text-neutral-950"),
        )}
        onClick={() => switchTo("en")}
      >
        EN
      </Button>
      <Button
        type="button"
        size="xs"
        variant={locale === "ar" ? "secondary" : "ghost"}
        className={cn(
          "rounded-full px-2.5 shadow-none",
          isMedia &&
            (locale === "ar"
              ? "bg-neutral-950 text-white hover:bg-neutral-900 hover:text-white"
              : "bg-transparent text-neutral-950 hover:bg-black/10 hover:text-neutral-950"),
        )}
        onClick={() => switchTo("ar")}
      >
        عربي
      </Button>
    </div>
  );
}
