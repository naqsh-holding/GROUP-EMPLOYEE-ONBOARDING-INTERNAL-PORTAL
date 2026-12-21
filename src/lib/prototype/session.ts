import { cookies } from "next/headers";
import {
  ONBOARDING_STEP_COUNT,
  PROTOTYPE_ONBOARDING_COOKIE,
  PROTOTYPE_SESSION_COOKIE,
} from "@/lib/prototype/constants";
import { sampleGuides, samplePolicies } from "@/lib/prototype/data";
import type { OnboardingProgress, PrototypeSession } from "@/types/portal";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 14;

const LAST_SETUP_GUIDE_INDEX = sampleGuides.length - 1;
const ACCEPT_POLICY_INDEX = samplePolicies.length;

function clampIndex(value: unknown, max: number) {
  if (!Number.isInteger(value)) {
    return 0;
  }

  return Math.min(Math.max(value as number, 0), max);
}

function clampSetupGuideIndex(value: unknown) {
  return clampIndex(value, LAST_SETUP_GUIDE_INDEX);
}

function clampPolicyIndex(value: unknown) {
  return clampIndex(value, ACCEPT_POLICY_INDEX);
}

export const defaultOnboardingProgress = (): OnboardingProgress => ({
  currentStep: 0,
  completedSteps: [],
  acknowledgedPolicyIds: [],
  setupGuideIndex: 0,
  policyIndex: 0,
  completed: false,
});

export function parseSessionCookie(
  value: string | undefined,
): PrototypeSession | null {
  if (!value) {
    return null;
  }

  try {
    const parsed = JSON.parse(value) as PrototypeSession;
    if (parsed.authenticated === true && typeof parsed.employeeId === "string") {
      return parsed;
    }
  } catch {
    return null;
  }

  return null;
}

export function parseOnboardingCookie(
  value: string | undefined,
): OnboardingProgress {
  if (!value) {
    return defaultOnboardingProgress();
  }

  try {
    const parsed = JSON.parse(value) as OnboardingProgress;
    const currentStep = Number.isInteger(parsed.currentStep)
      ? Math.min(Math.max(parsed.currentStep, 0), ONBOARDING_STEP_COUNT - 1)
      : 0;

    return {
      currentStep,
      completedSteps: Array.isArray(parsed.completedSteps)
        ? parsed.completedSteps.filter(
            (step) =>
              Number.isInteger(step) &&
              step >= 0 &&
              step < ONBOARDING_STEP_COUNT,
          )
        : [],
      acknowledgedPolicyIds: Array.isArray(parsed.acknowledgedPolicyIds)
        ? parsed.acknowledgedPolicyIds.filter((id) => typeof id === "string")
        : [],
      setupGuideIndex: clampSetupGuideIndex(parsed.setupGuideIndex),
      policyIndex: clampPolicyIndex(parsed.policyIndex),
      completed: parsed.completed === true,
    };
  } catch {
    return defaultOnboardingProgress();
  }
}

export function serializeCookie(value: unknown) {
  return JSON.stringify(value);
}

export async function getPrototypeSession() {
  const store = await cookies();
  return parseSessionCookie(store.get(PROTOTYPE_SESSION_COOKIE)?.value);
}

export async function getOnboardingProgress() {
  const store = await cookies();
  return parseOnboardingCookie(store.get(PROTOTYPE_ONBOARDING_COOKIE)?.value);
}

export async function setPrototypeSession(session: PrototypeSession) {
  const store = await cookies();
  store.set(PROTOTYPE_SESSION_COOKIE, serializeCookie(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function setOnboardingProgress(progress: OnboardingProgress) {
  const store = await cookies();
  store.set(PROTOTYPE_ONBOARDING_COOKIE, serializeCookie(progress), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function clearPrototypeCookies() {
  const store = await cookies();
  store.delete(PROTOTYPE_SESSION_COOKIE);
  store.delete(PROTOTYPE_ONBOARDING_COOKIE);
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  };
}
