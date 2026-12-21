import { Suspense } from "react";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { samplePolicies } from "@/lib/prototype/data";
import { getOnboardingProgress } from "@/lib/prototype/session";
import { Reveal } from "@/components/motion/reveal";
import { PolicyBook } from "@/components/policies/policy-book";

async function PoliciesContent() {
  const t = await getTranslations("Policies");
  const onboarding = await getTranslations("Onboarding");
  const common = await getTranslations("Common");
  const progress = await getOnboardingProgress();
  const isArabic = (await getLocale()) === "ar";

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="space-y-3">
        {samplePolicies.map((policy, index) => (
          <Reveal key={policy.id} delay={160 + index * 55}>
            <div className="space-y-3">
              <PolicyBook
                index={index}
                title={isArabic ? policy.titleAr : policy.titleEn}
                paragraphs={isArabic ? policy.bodyAr : policy.bodyEn}
              />
              <div className="flex items-center justify-between px-1">
                {policy.required ? (
                  <Badge variant="outline">{common("required")}</Badge>
                ) : (
                  <span />
                )}
                <p className="text-xs text-muted-foreground">
                  {progress.acknowledgedPolicyIds.includes(policy.id)
                    ? onboarding("acknowledged")
                    : onboarding("acknowledge")}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default async function PoliciesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading</div>}>
      <PoliciesContent />
    </Suspense>
  );
}
