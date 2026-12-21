import { getTranslations } from "next-intl/server";

export async function PrototypeBanner() {
  const t = await getTranslations("Prototype");

  return (
    <div className="border-b border-border bg-[#101114] px-4 py-2 text-center text-xs text-muted-foreground">
      {t("banner")}
    </div>
  );
}
