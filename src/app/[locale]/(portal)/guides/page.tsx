import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { SetupGuide } from "@/components/guides/setup-guide";
import { sampleGuides } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Guides");
  const isArabic = (await getLocale()) === "ar";

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="space-y-4">
        {sampleGuides.map((guide, index) => (
          <Reveal key={guide.id} delay={160 + index * 70}>
            <SetupGuide
              index={index}
              title={isArabic ? guide.titleAr : guide.titleEn}
              summary={isArabic ? guide.summaryAr : guide.summaryEn}
              benefit={isArabic ? guide.benefitAr : guide.benefitEn}
              steps={isArabic ? guide.stepsAr : guide.stepsEn}
              stepsLabel={t("steps")}
              logo={guide.logo}
              appStoreLabel={t("appStore")}
              playStoreLabel={t("playStore")}
              whatsappLabel={t("whatsappJoin")}
              appStoreUrl={
                "appStoreUrl" in guide ? guide.appStoreUrl : undefined
              }
              playStoreUrl={
                "playStoreUrl" in guide ? guide.playStoreUrl : undefined
              }
              whatsappGroupUrl={
                "whatsappGroupUrl" in guide
                  ? guide.whatsappGroupUrl
                  : undefined
              }
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
