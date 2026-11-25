import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, localeHref, type Locale } from "@/lib/locale";
import { projectPath } from "@/lib/projects";
import { getDictionary } from "@/content/dictionaries";
import { primeInfinitySlug } from "@/content/project-catalog";
import { Hero } from "@/components/shared/hero";
import { Presentation } from "@/components/sections/about/presentation";
import { Expertise } from "@/components/sections/about/expertise";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).about.aboutMeta, "/about", locale);
}

export default async function AboutPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const {
    about: {
      aboutHero,
      aboutPresentation,
      aboutExpertiseIntro,
    },
    services: { services },
  } = getDictionary(locale);

  return (
    <>
      <Hero {...aboutHero} size="compact" />
      <Presentation {...aboutPresentation} ctaHref={localeHref(locale, projectPath(primeInfinitySlug))} />
      <Expertise {...aboutExpertiseIntro} services={services} />
    </>
  );
}
