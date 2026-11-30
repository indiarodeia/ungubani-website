import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { Cta } from "@/components/shared/cta";
import {
  LsfArchitectureBand,
  LsfAzoresStatement,
  LsfFaqEditorial,
  LsfPageHero,
} from "@/components/sections/lsf/v2/lsf-page-sections";
import { LsfLayers } from "@/components/sections/lsf/v2/lsf-layers";
import { LsfAdvantagesCarousel } from "@/components/sections/lsf/v2/lsf-advantages-carousel";
import { LsfProcess } from "@/components/sections/lsf/v2/lsf-process";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).lsf.lsfMeta, "/lsf", locale);
}

export default async function LsfPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const {
    lsf: {
      lsfHero,
      lsfIntroduction,
      lsfSystemDiagram,
      lsfAdvantagesIntro,
      lsfAdvantages,
      lsfSustainability,
      lsfArchitecture,
      lsfApproach,
      lsfMultidisciplinary,
      lsfAzores,
      lsfFaqIntro,
      lsfFaq,
      lsfCta,
    },
  } = getDictionary(locale);

  return (
    <>
      <LsfPageHero {...lsfHero} />
      <LsfLayers intro={lsfIntroduction} {...lsfSystemDiagram} />
      <LsfAdvantagesCarousel {...lsfAdvantagesIntro} items={lsfAdvantages} />
      <LsfArchitectureBand {...lsfArchitecture} sustainability={lsfSustainability} />
      <LsfProcess {...lsfApproach} team={lsfMultidisciplinary} />
      <LsfAzoresStatement {...lsfAzores} />
      <LsfFaqEditorial {...lsfFaqIntro} items={lsfFaq} />
      <Cta {...lsfCta} variant="navy" />
    </>
  );
}
