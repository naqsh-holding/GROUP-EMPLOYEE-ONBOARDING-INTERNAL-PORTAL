import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OnboardingChart } from "@/components/admin/onboarding-chart";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";

const modules = [
  "employees",
  "imports",
  "companies",
  "departments",
  "org",
  "onboarding",
  "guides",
  "policies",
  "resources",
  "announcements",
  "permissions",
  "audit",
  "settings",
] as const;

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Admin");
  const nav = await getTranslations("AdminNav");

  const stats = [
    [t("employees"), "128"],
    [t("onboarding"), "14"],
    [t("acknowledgements"), "9"],
    [t("imports"), "18 Dec 2026"],
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map(([label, value], index) => (
          <Reveal key={label} delay={160 + index * 60}>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  {label}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-medium">{value}</CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal delay={400}>
        <Card>
          <CardHeader>
            <CardTitle>{t("chartTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <OnboardingChart />
          </CardContent>
        </Card>
      </Reveal>
      <div>
        <Reveal delay={460}>
          <h2 className="mb-4 text-lg font-medium">{t("modules")}</h2>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((module, index) => (
            <Reveal key={module} delay={500 + index * 40}>
              <Link
                href={`/admin/${module}`}
                className="block rounded-xl border border-border bg-card px-4 py-4 text-sm transition-colors hover:bg-accent"
              >
                {nav(module)}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
