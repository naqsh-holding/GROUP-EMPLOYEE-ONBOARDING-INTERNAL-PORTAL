import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sampleResources } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Resources");
  const isArabic = (await getLocale()) === "ar";

  return (
    <div className="space-y-8">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="grid gap-4 md:grid-cols-3">
        {sampleResources.map((resource, index) => (
          <Reveal key={resource.id} delay={160 + index * 70}>
            <Card>
              <CardHeader>
                <CardTitle>
                  {isArabic ? resource.titleAr : resource.titleEn}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {resource.updated}
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
