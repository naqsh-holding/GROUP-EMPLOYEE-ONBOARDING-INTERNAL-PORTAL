"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  readClientOnboarding,
  readClientSession,
} from "@/lib/prototype/client-session";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const path = (pathname.replace(/\/$/, "") || "/").replace(/\/+/g, "/");
    const session = readClientSession();
    const progress = readClientOnboarding();
    const isLogin = path === "/login";
    const isOnboarding = path === "/onboarding";

    if (!session && !isLogin) {
      router.replace("/login");
      return;
    }

    if (session && isLogin) {
      router.replace(progress.completed ? "/" : "/onboarding");
      return;
    }

    if (session && !progress.completed && !isOnboarding) {
      router.replace("/onboarding");
      return;
    }

    if (session && progress.completed && isOnboarding) {
      router.replace("/journey");
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Loading
      </div>
    );
  }

  return children;
}
