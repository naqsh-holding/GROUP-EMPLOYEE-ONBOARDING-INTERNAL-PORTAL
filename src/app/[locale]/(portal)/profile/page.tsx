import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { sampleEmployee } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Profile");
  const isArabic = (await getLocale()) === "ar";

  const fields = [
    [isArabic ? "رقم الموظف" : "Employee ID", sampleEmployee.employeeId],
    [
      isArabic ? "الاسم" : "Full name",
      isArabic ? sampleEmployee.fullNameAr : sampleEmployee.fullNameEn,
    ],
    [isArabic ? "البريد الوظيفي" : "Work email", sampleEmployee.workEmail],
    [isArabic ? "الهاتف" : "Phone", sampleEmployee.phone],
    [
      isArabic ? "الشركة" : "Company",
      isArabic ? sampleEmployee.companyNameAr : sampleEmployee.companyNameEn,
    ],
    [
      isArabic ? "الإدارة" : "Department",
      isArabic ? sampleEmployee.departmentNameAr : sampleEmployee.departmentNameEn,
    ],
    [
      isArabic ? "المسمى الوظيفي" : "Job title",
      isArabic ? sampleEmployee.jobTitleAr : sampleEmployee.jobTitleEn,
    ],
    [isArabic ? "تاريخ الانضمام" : "Joining date", sampleEmployee.joiningDate],
    [
      isArabic ? "موقع المكتب" : "Office location",
      isArabic ? sampleEmployee.officeLocationAr : sampleEmployee.officeLocationEn,
    ],
    [isArabic ? "الحالة" : "Status", sampleEmployee.employeeStatus],
    [isArabic ? "النوع" : "Type", sampleEmployee.employeeType],
  ];

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <Reveal delay={160}>
        <p className="text-sm text-muted-foreground">{t("locked")}</p>
      </Reveal>
      <Reveal delay={220}>
        <Card>
          <CardContent className="divide-y divide-border p-0">
            {fields.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="text-sm font-medium">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
