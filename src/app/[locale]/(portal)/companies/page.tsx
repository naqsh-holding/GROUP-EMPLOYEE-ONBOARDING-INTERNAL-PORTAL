import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { CompanyPortfolio } from "@/components/companies/company-portfolio";
import { sampleCompanies } from "@/lib/prototype/data";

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
    <CompanyPortfolio
      title={t("title")}
      description={t("description")}
      allLabel={t("all")}
      visitLabel={t("visit")}
      companies={sampleCompanies.map((company) => ({
        code: company.code,
        name: isArabic ? company.nameAr : company.nameEn,
        category: isArabic ? company.categoryAr : company.categoryEn,
        summary: isArabic ? company.summaryAr : company.summaryEn,
        location: isArabic ? company.locationAr : company.locationEn,
        website: company.website,
      }))}
    />
  );
}
