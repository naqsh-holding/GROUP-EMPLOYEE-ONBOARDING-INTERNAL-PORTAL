"use client";

import { useEffect, useState } from "react";
import { Globe, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { CompanyLogo } from "@/components/brand/company-logo";
import { TeamDragStrip } from "@/components/onboarding/team-drag-strip";

type TeamMember = {
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  email: string;
  photo?: string;
};

type CompanyProfileProps = {
  isArabic: boolean;
  code: string;
  name: string;
  summary: string;
  website: string;
  locationLabel: string;
  mapsUrl?: string;
  socials: {
    linkedin?: string;
    x?: string;
    instagram?: string;
  };
  team: readonly TeamMember[];
  eyebrow: string;
  title: string;
  body: string;
};

const FEMALE_TEAM_AVATAR = "/brand/team/female-avatar.jpg";
const MALE_TEAM_AVATAR = "/brand/team/male-avatar.jpg";
const MALE_TEAM_NAMES = new Set([
  "Faisal Al-Mutairi",
  "Majed Al-Harbi",
  "Rami Al-Dosari",
  "Yousef Al-Harbi",
  "Sami Al-Dosari",
  "Turki Al-Ghamdi",
  "Abdullah Al-Anzi",
  "Omar Al-Subaie",
]);

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.849L1.25 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function CompanyProfile({
  isArabic,
  code,
  name,
  summary,
  website,
  locationLabel,
  mapsUrl,
  socials,
  team,
  eyebrow,
  title,
  body,
}: CompanyProfileProps) {
  const t = useTranslations("Onboarding");
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setCompact(false);
    const timer = window.setTimeout(() => {
      setCompact(true);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [code, website, team]);

  const linkClass =
    "inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-sm text-white transition-colors hover:bg-white/10";

  const teamWithPhotos = team.map((member) => {
    if (member.photo) {
      return { ...member, photo: member.photo };
    }

    return {
      ...member,
      photo: MALE_TEAM_NAMES.has(member.nameEn)
        ? MALE_TEAM_AVATAR
        : FEMALE_TEAM_AVATAR,
    };
  });

  return (
    <div
      className={cn(
        "company-compact-stage mx-auto flex w-full max-w-5xl flex-col text-center",
        compact && "is-compact",
      )}
    >
      <div className="flex flex-col">
        <p
          className={cn(
            "font-medium text-primary transition-[font-size,opacity] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            compact ? "text-[9px]" : "text-[10px]",
          )}
        >
          {eyebrow}
        </p>
        <h1
          className={cn(
            "font-semibold tracking-tight text-foreground transition-[margin,font-size] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            compact
              ? "mt-1.5 text-xs sm:text-sm"
              : "mt-3 text-sm sm:text-base",
          )}
        >
          {title}
        </h1>
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity,margin] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            compact
              ? "mt-0 grid-rows-[0fr] opacity-0"
              : "mt-2.5 grid-rows-[1fr] opacity-100",
          )}
        >
          <p className="min-h-0 overflow-hidden text-[11px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">
            {body}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "company-liquid-intro mx-auto flex w-full flex-col items-center gap-5 transition-[margin] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          compact ? "mt-5" : "mt-8",
        )}
      >
        <div className="company-liquid-item" style={{ animationDelay: "40ms" }}>
          <CompanyLogo
            code={code}
            name={name}
            size="lg"
            className="max-w-[14rem] brightness-0 invert"
          />
        </div>

        <p
          className="company-liquid-item max-w-md text-sm leading-6 text-muted-foreground"
          style={{ animationDelay: "160ms" }}
        >
          {summary}
        </p>

        <div
          className="company-liquid-item flex flex-wrap items-center justify-center gap-2"
          style={{ animationDelay: "280ms" }}
        >
          <ExternalLink href={website} className={linkClass}>
            <Globe className="size-4" />
            {t("companyWebsite")}
          </ExternalLink>
          {mapsUrl ? (
            <ExternalLink href={mapsUrl} className={linkClass}>
              <MapPin className="size-4" />
              {locationLabel}
            </ExternalLink>
          ) : null}
          {socials.linkedin ? (
            <ExternalLink href={socials.linkedin} className={linkClass}>
              <LinkedinIcon className="size-4" />
              LinkedIn
            </ExternalLink>
          ) : null}
          {socials.x ? (
            <ExternalLink href={socials.x} className={linkClass}>
              <XIcon className="size-3.5" />
              X
            </ExternalLink>
          ) : null}
          {socials.instagram ? (
            <ExternalLink href={socials.instagram} className={linkClass}>
              <InstagramIcon className="size-4" />
              Instagram
            </ExternalLink>
          ) : null}
        </div>
      </div>

      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity,margin] duration-[1700ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          compact
            ? "mt-6 grid-rows-[1fr] opacity-100 delay-200"
            : "pointer-events-none mt-0 grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={cn(
              "transition-transform duration-[1700ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              compact ? "translate-y-0 delay-200" : "translate-y-8",
            )}
          >
            <TeamDragStrip isArabic={isArabic} team={teamWithPhotos} />
          </div>
        </div>
      </div>
    </div>
  );
}
