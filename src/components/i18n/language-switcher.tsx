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
              ? "bg-white text-black hover:bg-white/90 hover:text-black"
              : "bg-transparent text-white/80 hover:bg-white/10 hover:text-white"),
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
              ? "bg-white text-black hover:bg-white/90 hover:text-black"
              : "bg-transparent text-white/80 hover:bg-white/10 hover:text-white"),
        )}
        onClick={() => switchTo("ar")}
      >
        عربي
      </Button>
    </div>
  );
}
