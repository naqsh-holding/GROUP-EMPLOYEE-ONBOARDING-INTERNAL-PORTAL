import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/layout/empty-state";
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

type AdminModule = (typeof modules)[number];

function isAdminModule(value: string): value is AdminModule {
  return modules.includes(value as AdminModule);
}

export function generateStaticParams() {
  return modules.map((module) => ({ module }));
}

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ locale: string; module: string }>;
}) {
  const { locale, module } = await params;
  setRequestLocale(locale);

  if (!isAdminModule(module)) {
    notFound();
  }

  const t = await getTranslations("Admin");
  const nav = await getTranslations("AdminNav");

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={nav(module)}
        description={t("placeholder")}
      />
      <Reveal delay={180}>
        <EmptyState title={nav(module)} description={t("placeholder")} />
      </Reveal>
    </div>
  );
}
