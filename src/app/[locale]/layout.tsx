import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AuthGate } from "@/components/auth/auth-gate";
import { DocumentLocale } from "@/components/i18n/document-locale";
import { Providers } from "@/components/providers";
import { localeDirection, routing, type AppLocale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const appLocale = locale as AppLocale;
  const direction = localeDirection(appLocale);

  return (
    <NextIntlClientProvider messages={messages}>
      <DocumentLocale locale={appLocale} />
      <Providers direction={direction}>
        <AuthGate>{children}</AuthGate>
      </Providers>
    </NextIntlClientProvider>
  );
}
