import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { samplePolicies } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Journey");
  const onboarding = await getTranslations("Onboarding");
  const isArabic = (await getLocale()) === "ar";

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <Reveal delay={160}>
        <Card>
          <CardHeader>
            <CardTitle>{onboarding("completeTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge variant="outline">
              {isArabic ? "مكتمل" : "Completed"}
            </Badge>
            <div className="space-y-2">
              {samplePolicies.map((policy) => (
                <div
                  key={policy.id}
                  className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <span>{isArabic ? policy.titleAr : policy.titleEn}</span>
                  <span className="text-xs text-muted-foreground">
                    {onboarding("acknowledged")}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
