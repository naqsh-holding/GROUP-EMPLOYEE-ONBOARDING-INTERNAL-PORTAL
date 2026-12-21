"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { BadgeCheck, Eye, EyeOff, Lock } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { clientLogin } from "@/lib/prototype/client-session";

const schema = z.object({
  employeeId: z.string().trim().min(3).max(32),
  password: z.string().min(8).max(128),
});

type LoginValues = z.infer<typeof schema>;

export function LoginForm() {
  const t = useTranslations("Login");
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      employeeId: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginValues) {
    setPending(true);
    const result = clientLogin(values);
    setPending(false);

    if (!result.ok) {
      toast.error(result.error === "invalid" ? t("invalid") : t("credentials"));
      return;
    }

    router.replace(result.destination);
  }

  return (
    <form className="space-y-3.5" onSubmit={form.handleSubmit(onSubmit)}>
      <label className="relative block">
        <span className="sr-only">{t("employeeId")}</span>
        <BadgeCheck
          className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
          strokeWidth={1.75}
        />
        <Input
          id="employeeId"
          autoComplete="username"
          placeholder={t("employeeIdPlaceholder")}
          className="h-12 rounded-xl border-transparent bg-neutral-100/90 pe-3.5 ps-10 text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-neutral-300 focus-visible:bg-white focus-visible:ring-neutral-900/10"
          {...form.register("employeeId")}
        />
      </label>

      <label className="relative block">
        <span className="sr-only">{t("password")}</span>
        <Lock
          className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
          strokeWidth={1.75}
        />
        <Input
          id="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder={t("password")}
          className="h-12 rounded-xl border-transparent bg-neutral-100/90 pe-11 ps-10 text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-neutral-300 focus-visible:bg-white focus-visible:ring-neutral-900/10"
          {...form.register("password")}
        />
        <button
          type="button"
          className="absolute end-2.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:text-neutral-700"
          onClick={() => setShowPassword((value) => !value)}
          aria-label={showPassword ? t("hidePassword") : t("showPassword")}
        >
          {showPassword ? (
            <EyeOff className="size-4" strokeWidth={1.75} />
          ) : (
            <Eye className="size-4" strokeWidth={1.75} />
          )}
        </button>
      </label>

      <div className="flex justify-end pt-0.5">
        <button
          type="button"
          className="text-xs text-neutral-500 transition-colors hover:text-neutral-800"
          onClick={() => toast.message(t("help"))}
        >
          {t("forgot")}
        </button>
      </div>

      <Button
        type="submit"
        className="h-12 w-full rounded-xl bg-neutral-950 text-white hover:bg-neutral-800"
        disabled={pending}
      >
        {t("submit")}
      </Button>
    </form>
  );
}
