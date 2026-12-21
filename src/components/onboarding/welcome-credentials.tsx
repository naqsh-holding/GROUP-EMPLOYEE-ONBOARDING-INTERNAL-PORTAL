"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PROTOTYPE_DEMO_PASSWORD } from "@/lib/prototype/constants";

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

export function WelcomeCredentials({ email }: { email: string }) {
  const t = useTranslations("Onboarding");
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState<"email" | "password" | null>(null);

  async function handleCopy(kind: "email" | "password", value: string) {
    const ok = await copyText(value);
    if (!ok) {
      toast.error(t("copyFailed"));
      return;
    }

    setCopied(kind);
    toast.success(t("copied"));
    window.setTimeout(() => {
      setCopied((current) => (current === kind ? null : current));
    }, 1600);
  }

  return (
    <div className="mx-auto w-full max-w-xl space-y-5 text-center">
      <div>
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          {t("emailLabel")}
        </p>
        <div className="mt-2 flex items-center justify-center gap-1.5">
          <p className="font-mono text-sm text-foreground">{email}</p>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            aria-label={t("copyEmail")}
            onClick={() => handleCopy("email", email)}
          >
            {copied === "email" ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
          </Button>
        </div>
      </div>

      <div>
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          {t("passwordLabel")}
        </p>
        <div className="mt-2 flex items-center justify-center gap-1">
          <p className="font-mono text-sm tracking-[0.18em] text-foreground">
            {showPassword
              ? PROTOTYPE_DEMO_PASSWORD
              : "•".repeat(PROTOTYPE_DEMO_PASSWORD.length)}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-foreground"
            aria-label={showPassword ? t("hidePassword") : t("showPassword")}
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-foreground"
            aria-label={t("copyPassword")}
            onClick={() => handleCopy("password", PROTOTYPE_DEMO_PASSWORD)}
          >
            {copied === "password" ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
