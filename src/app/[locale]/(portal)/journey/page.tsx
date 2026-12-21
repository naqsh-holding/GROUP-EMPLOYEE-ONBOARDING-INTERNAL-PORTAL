import { Suspense } from "react";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getOnboardingProgress } from "@/lib/prototype/session";
import { samplePolicies } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

async function JourneyContent() {
  const t = await getTranslations("Journey");
  const onboarding = await getTranslations("Onboarding");
  const progress = await getOnboardingProgress();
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
              {progress.completed
                ? isArabic
                  ? "مكتمل"
                  : "Completed"
                : isArabic
                  ? "غير مكتمل"
                  : "Incomplete"}
            </Badge>
            <div className="space-y-2">
              {samplePolicies.map((policy) => (
                <div
                  key={policy.id}
                  className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <span>{isArabic ? policy.titleAr : policy.titleEn}</span>
                  <span className="text-xs text-muted-foreground">
                    {progress.acknowledgedPolicyIds.includes(policy.id)
                      ? onboarding("acknowledged")
                      : onboarding("acknowledge")}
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

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading</div>}>
      <JourneyContent />
    </Suspense>
  );
}
