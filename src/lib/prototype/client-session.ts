"use client";

import {
  PROTOTYPE_DEMO_EMPLOYEE_ID,
  PROTOTYPE_DEMO_PASSWORD,
  PROTOTYPE_ONBOARDING_COOKIE,
  PROTOTYPE_SESSION_COOKIE,
} from "@/lib/prototype/constants";
import {
  defaultOnboardingProgress,
  parseOnboardingCookie,
  parseSessionCookie,
  serializeCookie,
} from "@/lib/prototype/session";
import {
  requiredPolicyIds,
  sampleGuides,
  samplePolicies,
} from "@/lib/prototype/data";
import type { OnboardingProgress, PrototypeSession } from "@/types/portal";

function readRaw(key: string) {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    return window.localStorage.getItem(key) ?? undefined;
  } catch {
    return undefined;
  }
}

function writeRaw(key: string, value: string | null) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if (value === null) {
      window.localStorage.removeItem(key);
      return;
    }

    window.localStorage.setItem(key, value);
  } catch {
    // Ignore quota / private-mode failures in the prototype.
  }
}

export function readClientSession(): PrototypeSession | null {
  return parseSessionCookie(readRaw(PROTOTYPE_SESSION_COOKIE));
}

export function readClientOnboarding(): OnboardingProgress {
  return parseOnboardingCookie(readRaw(PROTOTYPE_ONBOARDING_COOKIE));
}

export function writeClientSession(session: PrototypeSession | null) {
  writeRaw(
    PROTOTYPE_SESSION_COOKIE,
    session ? serializeCookie(session) : null,
  );
}

export function writeClientOnboarding(progress: OnboardingProgress) {
  writeRaw(PROTOTYPE_ONBOARDING_COOKIE, serializeCookie(progress));
}

export function clearClientPrototype() {
  writeClientSession(null);
  writeRaw(PROTOTYPE_ONBOARDING_COOKIE, null);
}

export function clientLogin(input: {
  employeeId: string;
  password: string;
}):
  | { ok: true; destination: "/onboarding" | "/" }
  | { ok: false; error: "invalid" | "credentials" } {
  const employeeId = input.employeeId.trim().toUpperCase();
  const password = input.password;

  if (employeeId.length < 3 || password.length < 8) {
    return { ok: false, error: "invalid" };
  }

  if (
    employeeId !== PROTOTYPE_DEMO_EMPLOYEE_ID ||
    password !== PROTOTYPE_DEMO_PASSWORD
  ) {
    return { ok: false, error: "credentials" };
  }

  writeClientSession({ employeeId, authenticated: true });
  const progress = readClientOnboarding();
  return {
    ok: true,
    destination: progress.completed ? "/" : "/onboarding",
  };
}

export function clientSaveOnboarding(progress: OnboardingProgress) {
  const session = readClientSession();
  if (!session) {
    return { ok: false as const };
  }

  const current = readClientOnboarding();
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

  writeClientOnboarding(nextProgress);
  return { ok: true as const, progress: nextProgress };
}

export function clientCompleteOnboarding(progress: OnboardingProgress):
  | { ok: true }
  | { ok: false; error: "unauthenticated" | "incomplete" } {
  const session = readClientSession();
  if (!session) {
    return { ok: false, error: "unauthenticated" };
  }

  const hasAllPolicies = requiredPolicyIds.every((id) =>
    progress.acknowledgedPolicyIds.includes(id),
  );
  const hasAllSteps = [0, 1, 2, 3, 4, 5].every((step) =>
    progress.completedSteps.includes(step),
  );

  if (!hasAllPolicies || !hasAllSteps) {
    return { ok: false, error: "incomplete" };
  }

  writeClientOnboarding({
    currentStep: 6,
    completedSteps: [0, 1, 2, 3, 4, 5, 6],
    acknowledgedPolicyIds: progress.acknowledgedPolicyIds,
    setupGuideIndex: progress.setupGuideIndex,
    policyIndex: progress.policyIndex,
    completed: true,
  });

  return { ok: true };
}

export { defaultOnboardingProgress };
