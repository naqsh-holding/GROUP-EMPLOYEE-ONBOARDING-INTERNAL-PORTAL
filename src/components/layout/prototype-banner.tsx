"use client";

import { useTranslations } from "next-intl";

export function PrototypeBanner() {
  const t = useTranslations("Prototype");

  return (
    <div className="border-b border-border bg-[#101114] px-4 py-2 text-center text-xs text-muted-foreground">
      {t("banner")}
    </div>
  );
}
