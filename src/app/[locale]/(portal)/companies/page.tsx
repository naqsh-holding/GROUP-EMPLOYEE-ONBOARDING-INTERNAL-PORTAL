import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompanyLogo } from "@/components/brand/company-logo";
import { sampleCompanies } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function CompaniesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Companies");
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
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>{isArabic ? company.summaryAr : company.summaryEn}</p>
                  <p>{isArabic ? company.locationAr : company.locationEn}</p>
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
