"use client";

import { useEffect } from "react";
import { localeDirection, type AppLocale } from "@/i18n/routing";

export function DocumentLocale({ locale }: { locale: AppLocale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeDirection(locale);
  }, [locale]);

  return null;
}
