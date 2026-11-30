import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, localeHref, type Locale } from "@/lib/locale";
import { projectPath } from "@/lib/projects";
import { getDictionary } from "@/content/dictionaries";
import { primeInfinitySlug, publishedProjects } from "@/content/project-catalog";
import { Cta } from "@/components/shared/cta";
import { AboutIntro, AboutPeople } from "@/components/sections/about/about-sections";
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
      aboutIntro,
      aboutPeople,
      aboutPresentation,
      aboutExpertiseIntro,
      aboutCta,
    },
    services: { services },
  } = getDictionary(locale);

  return (
    <>
      <Hero {...aboutHero} size="compact" />
      <AboutIntro {...aboutIntro} />
      <AboutPeople {...aboutPeople} />
      <Presentation
        {...aboutPresentation}
        image={publishedProjects[primeInfinitySlug].cover.src}
        ctaHref={localeHref(locale, projectPath(primeInfinitySlug))}
      />
      <Expertise {...aboutExpertiseIntro} services={services} />
      <Cta {...aboutCta} variant="navy" />
    </>
  );
}
