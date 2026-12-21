import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { OnboardingJourney } from "@/components/onboarding/onboarding-journey";
import { getOnboardingProgress } from "@/lib/prototype/session";

async function OnboardingContent() {
  const progress = await getOnboardingProgress();
  return <OnboardingJourney initialProgress={progress} />;
}

export default async function OnboardingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
          Loading
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
