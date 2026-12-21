import Image from "next/image";
import { asset } from "@/lib/asset";
import { cn } from "cn";

type SetupGuideProps = {
  index: number;
  title: string;
  summary: string;
  benefit: string;
  steps: readonly string[];
  stepsLabel: string;
  logo: string;
  appStoreLabel: string;
  playStoreLabel: string;
  whatsappLabel: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  whatsappGroupUrl?: string;
};

function StoreLink({
  href,
  children,
  variant = "default",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "whatsapp";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
        variant === "whatsapp"
          ? "bg-[#25D366] text-white hover:bg-[#1ebe57]"
          : "border border-border bg-background text-foreground hover:bg-muted",
      )}
    >
      {children}
    </a>
  );
}

export function SetupGuide({
  index,
  title,
  summary,
  benefit,
  steps,
  stepsLabel,
  logo,
  appStoreLabel,
  playStoreLabel,
  whatsappLabel,
  appStoreUrl,
  playStoreUrl,
  whatsappGroupUrl,
}: SetupGuideProps) {
  return (
    <article className="rounded-2xl bg-card p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-border/60">
          <Image
            src={asset(logo)}
            alt=""
            width={56}
            height={56}
            className="size-[70%] object-contain"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {summary}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-6 text-foreground">{benefit}</p>

      {(appStoreUrl || playStoreUrl || whatsappGroupUrl) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {whatsappGroupUrl ? (
            <StoreLink href={whatsappGroupUrl} variant="whatsapp">
              {whatsappLabel}
            </StoreLink>
          ) : null}
          {appStoreUrl ? (
            <StoreLink href={appStoreUrl}>{appStoreLabel}</StoreLink>
          ) : null}
          {playStoreUrl ? (
            <StoreLink href={playStoreUrl}>{playStoreLabel}</StoreLink>
          ) : null}
        </div>
      )}

      <p className="mt-6 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
        {stepsLabel}
      </p>
      <ol className="mt-3 space-y-3">
        {steps.map((step, stepIndex) => (
          <li key={step} className="flex gap-3 text-sm leading-6 text-foreground">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-medium text-muted-foreground ring-1 ring-border">
              {stepIndex + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
