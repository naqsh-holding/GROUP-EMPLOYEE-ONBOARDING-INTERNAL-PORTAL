import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { LoginForm } from "@/components/login/login-form";
import { PrototypeBanner } from "@/components/layout/prototype-banner";
import { asset } from "@/lib/asset";
import { LogIn } from "lucide-react";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Login");
  const prototype = await getTranslations("Prototype");

  return (
    <div className="relative flex min-h-svh flex-col bg-black">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden bg-black">
        <Image
          src={asset("/brand/login-bg-calligraphy.png")}
          alt=""
          fill
          preload
          unoptimized
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />
        <Image
          src={asset("/brand/login-bg-calligraphy.png")}
          alt=""
          width={703}
          height={1024}
          unoptimized
          className="absolute top-1/2 left-1/2 hidden h-[100dvw] w-[100dvh] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 object-cover md:block"
        />
      </div>

      <div className="relative z-10">
        <PrototypeBanner />
      </div>

      <div className="relative z-10 flex items-center justify-between px-6 py-5">
        <Logo markOnly tone="white" />
        <LanguageSwitcher surface="media" />
      </div>

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 pb-16">
        <div className="w-full max-w-[420px] rounded-[28px] border border-black/5 bg-white p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
          <div className="mx-auto flex size-11 items-center justify-center">
            <LogIn className="size-5 text-neutral-950" strokeWidth={1.75} />
          </div>
          <h1 className="mt-5 text-[1.7rem] font-semibold tracking-tight text-neutral-950">
            {t("title")}
          </h1>
          <p className="mx-auto mt-2 max-w-[18rem] text-sm leading-6 text-neutral-500">
            {t("description")}
          </p>
          <div className="mt-7 text-start">
            <LoginForm />
          </div>
          <p className="mt-5 text-xs leading-5 text-neutral-500">{t("help")}</p>
          <p className="mt-2 font-mono text-[11px] text-neutral-400">
            {prototype("demoHint")}
          </p>
        </div>
      </main>
    </div>
  );
}
