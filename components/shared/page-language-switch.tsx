"use client";

import { usePathname } from "next/navigation";

import { LanguageSwitch } from "@/components/shared/language-switch";
import { localeHref, type Locale } from "@/lib/locale";

type PageLanguageSwitchProps = {
  locale: Locale;
  variant?: "light" | "dark";
  className?: string;
};

/** Language switch that links to the equivalent of the current page in each language. */
export function PageLanguageSwitch({ locale, variant, className }: PageLanguageSwitchProps) {
  const pathname = usePathname().replace(/\/$/, "");
  const homeHref = localeHref(locale, "/");
  const page = pathname.startsWith(homeHref) ? pathname.slice(homeHref.length) || "/" : "/";
  const hrefs = {
    pt: localeHref("pt", page),
    en: localeHref("en", page),
    fr: localeHref("fr", page),
  };

  return <LanguageSwitch locale={locale} hrefs={hrefs} variant={variant} className={className} />;
}
