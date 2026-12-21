import { cookies } from "next/headers";
import {
  PROTOTYPE_ONBOARDING_COOKIE,
  PROTOTYPE_SESSION_COOKIE,
} from "@/lib/prototype/constants";
import {
  defaultOnboardingProgress,
  parseOnboardingCookie,
  parseSessionCookie,
  serializeCookie,
} from "@/lib/prototype/session";
import type { OnboardingProgress, PrototypeSession } from "@/types/portal";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 14;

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

export { defaultOnboardingProgress };
