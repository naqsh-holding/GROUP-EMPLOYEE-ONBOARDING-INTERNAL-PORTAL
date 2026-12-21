import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  sampleAnnouncements,
  sampleEmployee,
  sampleGuides,
  sampleResources,
} from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const common = await getTranslations("Common");
  const nav = await getTranslations("Nav");
  const currentLocale = await getLocale();
  const isArabic = currentLocale === "ar";
  const name = isArabic ? sampleEmployee.fullNameAr : sampleEmployee.fullNameEn;
  const company = isArabic
    ? sampleEmployee.companyNameAr
    : sampleEmployee.companyNameEn;
  const title = isArabic ? sampleEmployee.jobTitleAr : sampleEmployee.jobTitleEn;
  const department = isArabic
    ? sampleEmployee.departmentNameAr
    : sampleEmployee.departmentNameEn;
  const manager = isArabic
    ? sampleEmployee.managerNameAr
    : sampleEmployee.managerNameEn;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("welcome", { name })}
        description={`${title} · ${department} · ${company}`}
        actions={<Badge variant="outline">{common("sampleData")}</Badge>}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Reveal delay={180}>
          <Card>
            <CardHeader>
              <CardTitle>{t("email")}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {sampleEmployee.workEmail}
            </CardContent>
          </Card>
        </Reveal>
        <Reveal delay={240}>
          <Card>
            <CardHeader>
              <CardTitle>{t("manager")}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {manager}
            </CardContent>
          </Card>
        </Reveal>
        <Reveal delay={300}>
          <Card>
            <CardHeader>
              <CardTitle>{t("pending")}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {t("pendingEmpty")}
            </CardContent>
          </Card>
        </Reveal>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal delay={360}>
          <Card>
            <CardHeader>
              <CardTitle>{t("announcements")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sampleAnnouncements.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <p className="text-sm">
                    {isArabic ? item.titleAr : item.titleEn}
                  </p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.date}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>
        <Reveal delay={420}>
          <Card>
            <CardHeader>
              <CardTitle>{t("resources")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sampleResources.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <p className="text-sm">
                    {isArabic ? item.titleAr : item.titleEn}
                  </p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.updated}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={480}>
        <Card>
          <CardHeader>
            <CardTitle>{t("quickLinks")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href="/guides">{nav("guides")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/policies">{nav("policies")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/guides">
                {sampleGuides[0][isArabic ? "titleAr" : "titleEn"]}
              </Link>
            </Button>
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
