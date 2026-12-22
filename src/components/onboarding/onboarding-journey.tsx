"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import {
  clientCompleteOnboarding,
  clientSaveOnboarding,
  readClientOnboarding,
} from "@/lib/prototype/client-session";
import { useRouter } from "@/i18n/navigation";
import {
  requiredPolicyIds,
  sampleCeo,
  sampleCompanies,
  sampleEmployee,
  sampleGuides,
  samplePolicies,
} from "@/lib/prototype/data";
import { ONBOARDING_STEP_COUNT } from "@/lib/prototype/constants";
import type { OnboardingProgress } from "@/types/portal";
import { Reveal } from "@/components/motion/reveal";
import { CompanyLogoCarousel } from "@/components/onboarding/company-logo-carousel";
import { OnboardingRail } from "@/components/onboarding/onboarding-rail";
import { WelcomeCredentials } from "@/components/onboarding/welcome-credentials";
import { CeoWelcome } from "@/components/onboarding/ceo-welcome";
import { CompanyProfile } from "@/components/onboarding/company-profile";
import { CompleteCelebration } from "@/components/onboarding/complete-celebration";
import { SetupGuide } from "@/components/guides/setup-guide";
import { PolicyBook } from "@/components/policies/policy-book";

const STEP_KEYS = [
  "welcome",
  "group",
  "company",
  "role",
  "setup",
  "policies",
  "complete",
] as const;

function StepHeader({
  eyebrow,
  title,
  body,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? "mx-auto max-w-2xl space-y-1 text-center transition-all duration-700"
          : "mx-auto max-w-2xl space-y-3 text-center transition-all duration-700"
      }
    >
      <Reveal>
        <p
          className={
            compact
              ? "text-[11px] font-medium text-primary"
              : "text-sm font-medium text-primary"
          }
        >
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={70}>
        <h1
          className={
            compact
              ? "text-lg font-semibold tracking-tight text-foreground sm:text-xl"
              : "text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          }
        >
          {title}
        </h1>
      </Reveal>
      <Reveal delay={140}>
        <p
          className={
            compact
              ? "text-xs leading-5 text-muted-foreground"
              : "text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7"
          }
        >
          {body}
        </p>
      </Reveal>
    </div>
  );
}

export function OnboardingJourney({
  initialProgress,
}: {
  initialProgress: OnboardingProgress;
}) {
  const t = useTranslations("Onboarding");
  const common = useTranslations("Common");
  const locale = useLocale();
  const router = useRouter();
  const isArabic = locale === "ar";
  const [progress, setProgress] = useState(initialProgress);
  const progressRef = useRef(initialProgress);
  const saveQueue = useRef(Promise.resolve());
  const advancing = useRef(false);
  const [slideDirection, setSlideDirection] = useState<"forward" | "back">(
    "forward",
  );
  const [pending, startTransition] = useTransition();
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    const stored = readClientOnboarding();
    progressRef.current = stored;
    setProgress(stored);
  }, []);

  const step = progress.currentStep;

  useEffect(() => {
    if (step !== 6) {
      setPortalReady(false);
    }
  }, [step]);

  const setupGuideIndex = Math.min(
    Math.max(progress.setupGuideIndex, 0),
    sampleGuides.length - 1,
  );
  const currentGuide = sampleGuides[setupGuideIndex];
  const policyIndex = Math.min(
    Math.max(progress.policyIndex ?? 0, 0),
    samplePolicies.length,
  );
  const currentPolicy =
    policyIndex < samplePolicies.length ? samplePolicies[policyIndex] : null;
  const policiesAccepted = requiredPolicyIds.every((id) =>
    progress.acknowledgedPolicyIds.includes(id),
  );
  const name = isArabic ? sampleEmployee.fullNameAr : sampleEmployee.fullNameEn;
  const company = isArabic
    ? sampleEmployee.companyNameAr
    : sampleEmployee.companyNameEn;
  const assignedCompany =
    sampleCompanies.find((item) => item.code === sampleEmployee.companyCode) ??
    sampleCompanies[0];
  const companySummary = isArabic
    ? assignedCompany.summaryAr
    : assignedCompany.summaryEn;
  const companyLocation = isArabic
    ? sampleEmployee.officeLocationAr
    : sampleEmployee.officeLocationEn;

  const breadcrumb = STEP_KEYS.slice(0, step + 1)
    .map((key) => t(`steps.${key}`))
    .join(" › ");

  function persist(updater: (current: OnboardingProgress) => OnboardingProgress) {
    const next = updater(progressRef.current);
    progressRef.current = next;
    setProgress(next);
    saveQueue.current = saveQueue.current
      .then(async () => {
        clientSaveOnboarding(progressRef.current);
      })
      .catch(() => undefined);
  }

  function goTo(nextStep: number) {
    setSlideDirection(
      nextStep >= progressRef.current.currentStep ? "forward" : "back",
    );
    persist((current) => ({
      ...current,
      currentStep: nextStep,
    }));
  }

  function goBack() {
    const current = progressRef.current;
    setSlideDirection("back");

    if (current.currentStep === 4 && current.setupGuideIndex > 0) {
      persist((latest) => ({
        ...latest,
        setupGuideIndex: latest.setupGuideIndex - 1,
      }));
      return;
    }

    if (current.currentStep === 5 && (current.policyIndex ?? 0) > 0) {
      persist((latest) => ({
        ...latest,
        policyIndex: (latest.policyIndex ?? 0) - 1,
      }));
      return;
    }

    goTo(current.currentStep - 1);
  }

  function continueForward() {
    if (advancing.current) {
      return;
    }

    const current = progressRef.current;
    const policiesReady = requiredPolicyIds.every((id) =>
      current.acknowledgedPolicyIds.includes(id),
    );

    advancing.current = true;
    setSlideDirection("forward");

    if (
      current.currentStep === 4 &&
      current.setupGuideIndex < sampleGuides.length - 1
    ) {
      persist((latest) => ({
        ...latest,
        setupGuideIndex: latest.setupGuideIndex + 1,
      }));
      window.setTimeout(() => {
        advancing.current = false;
      }, 250);
      return;
    }

    if (
      current.currentStep === 5 &&
      (current.policyIndex ?? 0) < samplePolicies.length
    ) {
      persist((latest) => ({
        ...latest,
        policyIndex: (latest.policyIndex ?? 0) + 1,
      }));
      window.setTimeout(() => {
        advancing.current = false;
      }, 250);
      return;
    }

    if (current.currentStep === 5 && !policiesReady) {
      advancing.current = false;
      toast.error(t("policyRequired"));
      return;
    }

    persist((latest) => {
      const completedSteps = latest.completedSteps.includes(latest.currentStep)
        ? latest.completedSteps
        : [...latest.completedSteps, latest.currentStep];

      return {
        ...latest,
        completedSteps,
        currentStep: Math.min(latest.currentStep + 1, ONBOARDING_STEP_COUNT - 1),
      };
    });
    window.setTimeout(() => {
      advancing.current = false;
    }, 250);
  }

  function toggleAcceptAll(checked: boolean) {
    persist((current) => ({
      ...current,
      acknowledgedPolicyIds: checked ? [...requiredPolicyIds] : [],
    }));
  }

  function finish() {
    startTransition(() => {
      const current = progressRef.current;
      const result = clientCompleteOnboarding({
        ...current,
        completedSteps: current.completedSteps.includes(5)
          ? current.completedSteps
          : [...current.completedSteps, 5],
      });

      if (!result.ok) {
        toast.error(t("cannotSkip"));
        return;
      }

      router.replace("/");
    });
  }

  return (
    <div
      className={cn(
        "flex h-svh overflow-hidden bg-background text-foreground",
        step === 2 ? "onboarding-dark" : "onboarding-light",
      )}
    >
      <OnboardingRail
        stepCount={ONBOARDING_STEP_COUNT}
        currentStep={step}
        completedSteps={progress.completedSteps}
        pending={pending}
        onSelect={goTo}
        progressLabel={t("progress", {
          current: step + 1,
          total: ONBOARDING_STEP_COUNT,
        })}
        collapsed={step === 6}
        inverted={step === 2}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header
          className={cn(
            "flex shrink-0 items-center justify-between gap-3 overflow-hidden px-4 transition-[transform,opacity,max-height,padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8",
            step === 6
              ? "pointer-events-none max-h-0 -translate-y-full py-0 opacity-0"
              : "max-h-24 translate-y-0 py-4 opacity-100",
          )}
        >
          <p className="truncate text-xs text-muted-foreground sm:text-sm">
            <span className="hidden sm:inline">{breadcrumb}</span>
            <span className="sm:hidden">
              {t("progress", {
                current: step + 1,
                total: ONBOARDING_STEP_COUNT,
              })}
            </span>
          </p>
          <LanguageSwitcher />
        </header>

        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-8">
            <div
              className={
                step === 2
                  ? "mx-auto flex min-h-full w-full max-w-5xl items-start justify-center py-4 sm:py-6"
                  : "mx-auto flex min-h-full w-full max-w-3xl items-center justify-center py-6 sm:py-10"
              }
            >
              <div
                key={
                  step === 4
                    ? `setup-${setupGuideIndex}`
                    : step === 5
                      ? `policy-${policyIndex}`
                      : step
                }
                className={
                  slideDirection === "forward"
                    ? "onboarding-slide-forward w-full"
                    : "onboarding-slide-back w-full"
                }
              >
                {step === 0 ? (
                  <section className="space-y-8">
                    <CeoWelcome
                      name={isArabic ? sampleCeo.nameAr : sampleCeo.nameEn}
                      title={isArabic ? sampleCeo.titleAr : sampleCeo.titleEn}
                      message={t("ceoMessage", { name })}
                    />
                    <Reveal delay={220}>
                      <div className="mx-auto flex max-w-xl justify-center">
                        <Badge variant="outline">{common("readOnly")}</Badge>
                      </div>
                    </Reveal>
                    <Reveal delay={280}>
                      <WelcomeCredentials email={sampleEmployee.workEmail} />
                    </Reveal>
                  </section>
                ) : null}

                {step === 1 ? (
                  <section className="space-y-8">
                    <StepHeader
                      eyebrow={t("eyebrows.group")}
                      title={t("groupTitle")}
                      body={t("groupBody")}
                    />
                    <Reveal delay={180}>
                      <CompanyLogoCarousel
                        companies={sampleCompanies}
                        isArabic={isArabic}
                        label={t("companyLogos")}
                      />
                    </Reveal>
                  </section>
                ) : null}

                {step === 2 ? (
                  <section className="w-full">
                    <CompanyProfile
                      isArabic={isArabic}
                      code={assignedCompany.code}
                      name={company}
                      summary={companySummary}
                      website={assignedCompany.website}
                      locationLabel={companyLocation}
                      mapsUrl={assignedCompany.mapsUrl}
                      socials={assignedCompany.socials}
                      team={assignedCompany.team}
                      eyebrow={t("eyebrows.company")}
                      title={t("companyTitle")}
                      body={t("companyBody", { company })}
                    />
                  </section>
                ) : null}

                {step === 3 ? (
                  <section className="space-y-8">
                    <StepHeader
                      eyebrow={t("eyebrows.role")}
                      title={t("roleTitle")}
                      body={t("roleBody")}
                    />
                    <dl className="mx-auto flex max-w-3xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-center sm:gap-0">
                      {[
                        [
                          isArabic ? "المسمى الوظيفي" : "Job title",
                          isArabic
                            ? sampleEmployee.jobTitleAr
                            : sampleEmployee.jobTitleEn,
                        ],
                        [
                          isArabic ? "الإدارة" : "Department",
                          isArabic
                            ? sampleEmployee.departmentNameAr
                            : sampleEmployee.departmentNameEn,
                        ],
                        [
                          isArabic ? "المدير المباشر" : "Reporting manager",
                          isArabic
                            ? sampleEmployee.managerNameAr
                            : sampleEmployee.managerNameEn,
                        ],
                      ].map(([label, value], index) => (
                        <Reveal
                          key={label}
                          delay={150 + index * 70}
                          className={
                            index > 0
                              ? "sm:border-s sm:border-border sm:ps-10 sm:ms-10"
                              : undefined
                          }
                        >
                          <div className="text-center">
                            <dt className="text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                              {label}
                            </dt>
                            <dd className="mt-2 text-base font-medium tracking-tight text-foreground sm:text-lg">
                              {value}
                            </dd>
                          </div>
                        </Reveal>
                      ))}
                    </dl>
                  </section>
                ) : null}

                {step === 4 && currentGuide ? (
                  <section className="space-y-8">
                    <StepHeader
                      eyebrow={t("eyebrows.guide", {
                        current: setupGuideIndex + 1,
                      })}
                      title={t("setupTitle")}
                      body={t("setupBody")}
                    />
                    <Reveal delay={180}>
                      <SetupGuide
                        index={setupGuideIndex}
                        title={
                          isArabic
                            ? currentGuide.titleAr
                            : currentGuide.titleEn
                        }
                        summary={
                          isArabic
                            ? currentGuide.summaryAr
                            : currentGuide.summaryEn
                        }
                        benefit={
                          isArabic
                            ? currentGuide.benefitAr
                            : currentGuide.benefitEn
                        }
                        steps={
                          isArabic
                            ? currentGuide.stepsAr
                            : currentGuide.stepsEn
                        }
                        stepsLabel={t("guideSteps")}
                        logo={currentGuide.logo}
                        appStoreLabel={t("guideAppStore")}
                        playStoreLabel={t("guidePlayStore")}
                        whatsappLabel={t("guideWhatsappJoin")}
                        appStoreUrl={
                          "appStoreUrl" in currentGuide
                            ? currentGuide.appStoreUrl
                            : undefined
                        }
                        playStoreUrl={
                          "playStoreUrl" in currentGuide
                            ? currentGuide.playStoreUrl
                            : undefined
                        }
                        whatsappGroupUrl={
                          "whatsappGroupUrl" in currentGuide
                            ? currentGuide.whatsappGroupUrl
                            : undefined
                        }
                      />
                    </Reveal>
                  </section>
                ) : null}

                {step === 5 && currentPolicy ? (
                  <section className="space-y-8">
                    <StepHeader
                      eyebrow={t("eyebrows.policy", {
                        current: policyIndex + 1,
                      })}
                      title={t("policiesTitle")}
                      body={t("policiesBody")}
                    />
                    <Reveal delay={180}>
                      <PolicyBook
                        index={policyIndex}
                        title={
                          isArabic
                            ? currentPolicy.titleAr
                            : currentPolicy.titleEn
                        }
                        paragraphs={
                          isArabic
                            ? currentPolicy.bodyAr
                            : currentPolicy.bodyEn
                        }
                      />
                    </Reveal>
                  </section>
                ) : null}

                {step === 5 && !currentPolicy ? (
                  <section className="space-y-8">
                    <StepHeader
                      eyebrow={t("eyebrows.accept")}
                      title={t("acceptTitle")}
                      body={t("acceptBody")}
                    />
                    <Reveal delay={160}>
                      <div className="mx-auto max-w-xl space-y-2 text-start">
                        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                          {t("acceptListLabel")}
                        </p>
                        <ul className="overflow-hidden rounded-2xl bg-card">
                          {samplePolicies.map((policy, index) => (
                            <li
                              key={policy.id}
                              className="flex items-center gap-3 border-b border-border px-4 py-3 text-sm last:border-b-0"
                            >
                              <span className="w-6 shrink-0 text-xs text-muted-foreground">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span>
                                {isArabic ? policy.titleAr : policy.titleEn}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                    <Reveal delay={220}>
                      <label className="mx-auto flex max-w-xl cursor-pointer items-start gap-3 rounded-2xl border border-border bg-white p-5 text-start">
                        <Checkbox
                          checked={policiesAccepted}
                          onCheckedChange={(value) =>
                            toggleAcceptAll(value === true)
                          }
                          className="mt-0.5 size-5 border-[#a1a1aa] bg-white data-checked:border-primary data-checked:bg-primary"
                        />
                        <span className="text-sm leading-6 text-foreground">
                          {t("acceptAll")}
                        </span>
                      </label>
                    </Reveal>
                  </section>
                ) : null}

                {step === 6 ? (
                  <div className="flex w-full flex-col items-center">
                    <CompleteCelebration
                      joined={t("completeJoined", { name })}
                      ask={t("completeAsk")}
                      reply={t("completeReply")}
                      welcome={t("completeWelcome", { name })}
                      typingLabel={t("completeTyping")}
                      isArabic={isArabic}
                      onReady={setPortalReady}
                    />
                    <div
                      className={cn(
                        "mt-6 flex w-full max-w-xs flex-col items-center gap-2 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        portalReady
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-4 opacity-0",
                      )}
                    >
                      <Button
                        type="button"
                        size="lg"
                        className="complete-enter-btn h-11 w-full rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                        disabled={pending || !portalReady}
                        onClick={finish}
                      >
                        {t("enterPortal")}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        className="text-muted-foreground transition-opacity duration-300 hover:text-foreground"
                        disabled={pending}
                        onClick={goBack}
                      >
                        {common("back")}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <footer
            className={cn(
              "shrink-0 overflow-hidden border-t border-border/60 bg-background/90 px-4 backdrop-blur-sm transition-[transform,opacity,max-height,padding,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8",
              step === 6
                ? "pointer-events-none max-h-0 translate-y-full border-transparent py-0 opacity-0"
                : "max-h-40 translate-y-0 py-4 opacity-100 sm:py-5",
            )}
          >
            <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-2">
              <Button
                type="button"
                size="lg"
                className="h-11 w-full rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-300 hover:bg-primary/90"
                disabled={pending}
                onClick={continueForward}
              >
                {common("continue")}
              </Button>
              <div className="flex h-9 items-center justify-center">
                {step > 0 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-muted-foreground transition-opacity duration-300 hover:text-foreground"
                    disabled={pending}
                    onClick={goBack}
                  >
                    {common("back")}
                  </Button>
                ) : null}
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
