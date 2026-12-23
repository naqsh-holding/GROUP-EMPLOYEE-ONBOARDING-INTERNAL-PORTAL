import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { BookOpen, Building2, FileText } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { sampleEmployee } from "@/lib/prototype/data";
import { Reveal } from "@/components/motion/reveal";

function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const currentLocale = await getLocale();
  const isArabic = currentLocale === "ar";
  const name = firstName(
    isArabic ? sampleEmployee.fullNameAr : sampleEmployee.fullNameEn,
  );

  const cards = [
    {
      href: "/companies",
      icon: Building2,
      title: t("companiesTitle"),
      body: t("companiesBody"),
    },
    {
      href: "/guides",
      icon: BookOpen,
      title: t("guidesTitle"),
      body: t("guidesBody"),
    },
    {
      href: "/policies",
      icon: FileText,
      title: t("policiesTitle"),
      body: t("policiesBody"),
    },
  ] as const;

  return (
    <div className="portal-home -mx-4 -my-6 flex min-h-[calc(100%+3rem)] flex-col items-center justify-center bg-black px-4 py-12 sm:-mx-8 sm:-my-8 sm:min-h-[calc(100%+4rem)] sm:px-8">
      <div className="flex w-full max-w-3xl flex-col items-center text-center">
        <Reveal>
          <div className="portal-home-mark relative mb-8 flex size-24 items-center justify-center sm:size-28">
            <Logo markOnly tone="white" className="relative z-10 scale-[1.85]" />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {t("welcome", { name })}
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-3 text-sm text-white/45 sm:text-base">{t("prompt")}</p>
        </Reveal>

        <div className="mt-12 grid w-full gap-4 sm:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.href} delay={200 + index * 70}>
                <Link
                  href={card.href}
                  className="flex min-h-[11.5rem] flex-col rounded-[1.4rem] bg-[#141414] p-5 text-start transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#1b1b1b]"
                >
                  <Icon className="size-7 text-white" strokeWidth={1.6} />
                  <h2 className="mt-8 text-[15px] font-semibold tracking-tight text-white">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-5 text-white/45">
                    {card.body}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
