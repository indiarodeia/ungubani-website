import type { Metadata } from "next";
import type { PageMeta } from "@/content/types";
import { getDictionary } from "@/content/dictionaries";
import { locales, localeHref, type Locale } from "@/lib/locale";

const ogLocaleByLocale: Record<Locale, string> = {
  pt: "pt_PT",
  en: "en_US",
  fr: "fr_FR",
};

export function buildMetadata(meta: PageMeta, path: string, locale: Locale): Metadata {
  const { site: { siteConfig } } = getDictionary(locale);
  const canonical = localeHref(locale, path);
  // Shared 1200×630 card unless the page provides its own image.
  const image = meta.image !== undefined ? meta.image : {
    url: "/og/ungubani-og.jpg",
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} · ${siteConfig.tagline}`,
  };
  const images = image ? [image] : undefined;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localeHref(l, path)])),
        "x-default": localeHref("pt", path),
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: siteConfig.name,
      locale: ogLocaleByLocale[locale],
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images,
    },
  };
}
