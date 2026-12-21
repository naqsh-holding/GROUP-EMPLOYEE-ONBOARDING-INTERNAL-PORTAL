import { setRequestLocale } from "next-intl/server";
import { OnboardingJourney } from "@/components/onboarding/onboarding-journey";
import { defaultOnboardingProgress } from "@/lib/prototype/session";

export default async function OnboardingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <OnboardingJourney initialProgress={defaultOnboardingProgress()} />;
}
