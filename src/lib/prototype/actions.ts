"use server";

import { z } from "zod";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import {
  PROTOTYPE_DEMO_EMPLOYEE_ID,
  PROTOTYPE_DEMO_PASSWORD,
} from "@/lib/prototype/constants";
import {
  clearPrototypeCookies,
  defaultOnboardingProgress,
  getOnboardingProgress,
  getPrototypeSession,
  setOnboardingProgress,
  setPrototypeSession,
} from "@/lib/prototype/session-server";
import {
  requiredPolicyIds,
  sampleGuides,
  samplePolicies,
} from "@/lib/prototype/data";
import type { OnboardingProgress } from "@/types/portal";

const loginSchema = z.object({
  employeeId: z.string().trim().min(3).max(32),
  password: z.string().min(8).max(128),
});

export async function prototypeLogin(input: {
  employeeId: string;
  password: string;
}) {
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, error: "invalid" as const };
  }

  const employeeId = parsed.data.employeeId.toUpperCase();
  const password = parsed.data.password;

  if (
    employeeId !== PROTOTYPE_DEMO_EMPLOYEE_ID ||
    password !== PROTOTYPE_DEMO_PASSWORD
  ) {
    return { ok: false as const, error: "credentials" as const };
  }

  await setPrototypeSession({
    employeeId,
    authenticated: true,
  });

  const progress = await getOnboardingProgress();
  const locale = await getLocale();

  if (progress.completed) {
    redirect({ href: "/", locale });
  }

  redirect({ href: "/onboarding", locale });
}

export async function prototypeLogout() {
  await clearPrototypeCookies();
  const locale = await getLocale();
  redirect({ href: "/login", locale });
}

export async function saveOnboardingProgress(progress: OnboardingProgress) {
  const session = await getPrototypeSession();

  if (!session) {
    return { ok: false as const };
  }

  const current = await getOnboardingProgress();

  if (current.completed) {
    return { ok: true as const, progress: current };
  }

  const nextProgress: OnboardingProgress = {
    currentStep: progress.currentStep,
    completedSteps: progress.completedSteps,
    acknowledgedPolicyIds: progress.acknowledgedPolicyIds,
    setupGuideIndex: Number.isInteger(progress.setupGuideIndex)
      ? Math.min(
          Math.max(progress.setupGuideIndex, 0),
          sampleGuides.length - 1,
        )
      : 0,
    policyIndex: Number.isInteger(progress.policyIndex)
      ? Math.min(Math.max(progress.policyIndex, 0), samplePolicies.length)
      : 0,
    completed: false,
  };

  await setOnboardingProgress(nextProgress);
  return { ok: true as const, progress: nextProgress };
}

export async function completeOnboarding(progress: OnboardingProgress) {
  const session = await getPrototypeSession();

  if (!session) {
    return { ok: false as const, error: "unauthenticated" as const };
  }

  const hasAllPolicies = requiredPolicyIds.every((id) =>
    progress.acknowledgedPolicyIds.includes(id),
  );
  const hasAllSteps = [0, 1, 2, 3, 4, 5].every((step) =>
    progress.completedSteps.includes(step),
  );

  if (!hasAllPolicies || !hasAllSteps) {
    return { ok: false as const, error: "incomplete" as const };
  }

  const completed: OnboardingProgress = {
    currentStep: 6,
    completedSteps: [0, 1, 2, 3, 4, 5, 6],
    acknowledgedPolicyIds: progress.acknowledgedPolicyIds,
    setupGuideIndex: progress.setupGuideIndex,
    policyIndex: progress.policyIndex,
    completed: true,
  };

  await setOnboardingProgress(completed);
  const locale = await getLocale();
  redirect({ href: "/", locale });
}

export async function resetPrototypeOnboarding() {
  const session = await getPrototypeSession();
  if (!session) {
    return { ok: false as const };
  }

  await setOnboardingProgress(defaultOnboardingProgress());
  return { ok: true as const };
}
