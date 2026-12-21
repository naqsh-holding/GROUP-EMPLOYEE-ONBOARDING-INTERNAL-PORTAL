import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { refreshSupabaseSession } from "@/lib/supabase/proxy";

const intlMiddleware = createMiddleware(routing);

/**
 * Locale routing only. Prototype auth is client-side so the app can also
 * static-export to GitHub Pages (which cannot run middleware).
 */
export default async function proxy(request: NextRequest) {
  const intlResponse = intlMiddleware(request);

  if (intlResponse.headers.get("location")) {
    return intlResponse;
  }

  return refreshSupabaseSession(request, intlResponse);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
