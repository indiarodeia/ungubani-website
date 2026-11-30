import type { Metadata } from "next";
import "../globals.css";
import { Instrument_Serif, Manrope } from "next/font/google";
import { notFound } from "next/navigation";

import { cn } from "@/lib/utils";
import { siteUrl, allowIndexing } from "@/lib/site-url";
import { locales, isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { MotionObserver } from "@/components/motion/motion-observer";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ui-source",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
  display: "swap",
  variable: "--font-editorial-source",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type RootLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  const { siteConfig } = getDictionary(locale).site;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${siteConfig.name} — ${siteConfig.tagline}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    ...(allowIndexing ? {} : { robots: { index: false, follow: false } }),
  };
}

const htmlLangByLocale: Record<Locale, string> = {
  pt: "pt-PT",
  en: "en",
  fr: "fr",
};

const addressRegionByLocale: Record<Locale, string> = {
  pt: "Ilha Terceira, Açores",
  en: "Terceira Island, Azores",
  fr: "Île de Terceira, Açores",
};

const areaServedByLocale: Record<Locale, string> = {
  pt: "Açores, Portugal",
  en: "Azores, Portugal",
  fr: "Açores, Portugal",
};

function buildStructuredData(locale: Locale) {
  const { siteConfig } = getDictionary(locale).site;

  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: `${siteUrl}/${locale}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Angra do Heroísmo",
      addressRegion: addressRegionByLocale[locale],
      addressCountry: "PT",
    },
    areaServed: areaServedByLocale[locale],
  };
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const structuredData = buildStructuredData(locale);

  return (
    <html
      lang={htmlLangByLocale[locale]}
      suppressHydrationWarning
      className={cn("font-sans", manrope.variable, instrumentSerif.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        {children}
        <MotionObserver />
      </body>
    </html>
  );
}
