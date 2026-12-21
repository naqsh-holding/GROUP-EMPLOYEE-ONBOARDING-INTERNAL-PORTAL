import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Globe, Mail } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompanyLogo } from "@/components/brand/company-logo";
import { sampleCompanies } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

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

export default async function CompaniesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Companies");
  const onboarding = await getTranslations("Onboarding");
  const isArabic = (await getLocale()) === "ar";

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="grid gap-4 md:grid-cols-2">
        {sampleCompanies.map((company, index) => {
          const name = isArabic ? company.nameAr : company.nameEn;

          return (
            <Reveal key={company.code} delay={160 + index * 70}>
              <Card>
                <CardHeader className="space-y-4">
                  <div className="rounded-xl bg-white px-4 py-3">
                    <CompanyLogo code={company.code} name={name} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{company.code}</p>
                    <CardTitle>{name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>{isArabic ? company.summaryAr : company.summaryEn}</p>
                  <p>{isArabic ? company.locationAr : company.locationEn}</p>
                  <div className="flex flex-wrap gap-3 text-foreground">
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <Globe className="size-3.5" />
                      {onboarding("companyWebsite")}
                    </a>
                    {company.socials.linkedin ? (
                      <a
                        href={company.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <LinkedinIcon className="size-3.5" />
                        LinkedIn
                      </a>
                    ) : null}
                  </div>
                  <div className="space-y-2 border-t border-border pt-3">
                    <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                      {onboarding("companyTeamLabel")}
                    </p>
                    {company.team.slice(0, 2).map((member) => (
                      <a
                        key={member.email}
                        href={`mailto:${member.email}`}
                        className="flex items-center justify-between gap-3 hover:text-foreground"
                      >
                        <span>
                          {isArabic ? member.nameAr : member.nameEn}
                        </span>
                        <Mail className="size-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
