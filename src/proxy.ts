import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import {
  PROTOTYPE_ONBOARDING_COOKIE,
  PROTOTYPE_SESSION_COOKIE,
} from "@/lib/prototype/constants";
import {
  parseOnboardingCookie,
  parseSessionCookie,
} from "@/lib/prototype/session";
import { refreshSupabaseSession } from "@/lib/supabase/proxy";

const intlMiddleware = createMiddleware(routing);

function stripLocale(pathname: string) {
  const segments = pathname.split("/");
  const maybeLocale = segments[1];

  if (maybeLocale && routing.locales.includes(maybeLocale as "en" | "ar")) {
    const rest = `/${segments.slice(2).join("/")}`.replace(/\/$/, "");
    return {
      locale: maybeLocale,
      path: rest === "/" ? "/" : rest || "/",
    };
  }

  return { locale: routing.defaultLocale, path: pathname };
}

function copyIntlState(from: NextResponse, to: NextResponse) {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(cookie);
  });
  from.headers.forEach((value, key) => {
    if (key.toLowerCase() !== "location") {
      to.headers.set(key, value);
    }
  });
  return to;
}

export default async function proxy(request: NextRequest) {
  const intlResponse = intlMiddleware(request);

  if (intlResponse.headers.get("location")) {
    return intlResponse;
  }

  const { locale, path } = stripLocale(request.nextUrl.pathname);
  const session = parseSessionCookie(
    request.cookies.get(PROTOTYPE_SESSION_COOKIE)?.value,
  );
  const progress = parseOnboardingCookie(
    request.cookies.get(PROTOTYPE_ONBOARDING_COOKIE)?.value,
  );

  const isLogin = path === "/login";
  const isOnboarding = path === "/onboarding";
  const isPublic = isLogin;

  if (!session && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/login`;
    return copyIntlState(intlResponse, NextResponse.redirect(url));
  }

  if (session && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = progress.completed ? `/${locale}` : `/${locale}/onboarding`;
    return copyIntlState(intlResponse, NextResponse.redirect(url));
  }

  if (session && !progress.completed && !isOnboarding) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/onboarding`;
    return copyIntlState(intlResponse, NextResponse.redirect(url));
  }

  if (session && progress.completed && isOnboarding) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/journey`;
    return copyIntlState(intlResponse, NextResponse.redirect(url));
  }

  return refreshSupabaseSession(request, intlResponse);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
