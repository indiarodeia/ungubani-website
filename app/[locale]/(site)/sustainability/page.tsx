import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, localeHref, type Locale } from "@/lib/locale";
import { projectPath } from "@/lib/projects";
import { getDictionary } from "@/content/dictionaries";
import { primeInfinitySlug, publishedProjects } from "@/content/project-catalog";
import { Cta } from "@/components/shared/cta";
import {
  SustainabilityApproach,
  SustainabilityExample,
  SustainabilityHero,
  SustainabilityPillars,
} from "@/components/sections/sustainability/sustainability-sections";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).sustainability.sustainabilityMeta, "/sustainability", locale);
}

export default async function SustainabilityPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const {
    sustainability: {
      sustainabilityHero,
      sustainabilityApproach,
      sustainabilityPillarsIntro,
      sustainabilityPillars,
      sustainabilityExample,
      sustainabilityCta,
    },
  } = getDictionary(locale);

  const flagship = publishedProjects[primeInfinitySlug];
  const { imageAlt, imageCaption, ...example } = sustainabilityExample;

  return (
    <>
      <SustainabilityHero {...sustainabilityHero} />
      <SustainabilityApproach {...sustainabilityApproach} />
      <SustainabilityPillars {...sustainabilityPillarsIntro} pillars={sustainabilityPillars} />
      <SustainabilityExample
        {...example}
        image={{ src: flagship.cover.src, alt: imageAlt, caption: imageCaption }}
        ctaHref={localeHref(locale, projectPath(primeInfinitySlug))}
      />
      <Cta {...sustainabilityCta} variant="navy" />
    </>
  );
}
