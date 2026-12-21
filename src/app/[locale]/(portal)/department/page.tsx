import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sampleEmployee } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Department");
  const isArabic = (await getLocale()) === "ar";

  const rows = [
    [
      isArabic ? "الإدارة" : "Department",
      isArabic ? sampleEmployee.departmentNameAr : sampleEmployee.departmentNameEn,
    ],
    [
      isArabic ? "المسمى الوظيفي" : "Job title",
      isArabic ? sampleEmployee.jobTitleAr : sampleEmployee.jobTitleEn,
    ],
    [
      isArabic ? "المدير المباشر" : "Reporting manager",
      `${isArabic ? sampleEmployee.managerNameAr : sampleEmployee.managerNameEn} · ${isArabic ? sampleEmployee.managerTitleAr : sampleEmployee.managerTitleEn}`,
    ],
    [
      isArabic ? "رئيس الإدارة" : "Department head",
      `${isArabic ? sampleEmployee.departmentHeadNameAr : sampleEmployee.departmentHeadNameEn} · ${isArabic ? sampleEmployee.departmentHeadTitleAr : sampleEmployee.departmentHeadTitleEn}`,
    ],
  ];

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="grid gap-4 md:grid-cols-2">
        {rows.map(([label, value], index) => (
          <Reveal key={label} delay={160 + index * 70}>
            <Card>
              <CardHeader>
                <CardTitle>{label}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {value}
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
