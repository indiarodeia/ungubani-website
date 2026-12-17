import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, localeHref, type Locale } from "@/lib/locale";
import { getPublishedProjects, projectPath } from "@/lib/projects";
import { getDictionary } from "@/content/dictionaries";
import { primeInfinitySlug } from "@/content/project-catalog";
import { Cta } from "@/components/shared/cta";
import { CompanyIntro } from "@/components/sections/home/company-intro";
import { EditorialHero } from "@/components/sections/home/editorial-hero";
import { ServicesIndex } from "@/components/sections/home/services-index";
import { LsfHighlight } from "@/components/sections/home/lsf-highlight";
import { SustainabilityHighlight } from "@/components/sections/home/sustainability-highlight";
import { HomeProjects } from "@/components/sections/home/home-projects";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).home.homeMeta, "/", locale);
}

export default async function Home({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const {
    home: {
      homeHero,
      homeAbout,
      homeServicesIntro,
      homeLsf,
      homeSustainability,
      homeProjectsIntro,
      homeFlagshipProject,
      homeCta,
    },
    services: { services },
    projects: { projectLabels },
  } = getDictionary(locale);

  const projects = getPublishedProjects(locale);
  const flagship = projects.find((project) => project.slug === primeInfinitySlug);
  const otherProjects = projects.filter((project) => project.featured && project !== flagship);
  const cover = flagship?.cover;
  const isRender = cover?.kind === "render";
  const flagshipHref = localeHref(locale, projectPath(primeInfinitySlug));

  return (
    <>
      <EditorialHero
        {...homeHero}
        media={cover && flagship ? {
          src: cover.heroSrc ?? cover.src,
          alt: flagship.coverAlt ?? flagship.name,
          name: flagship.name,
          caption: isRender ? `${projectLabels.render} · ${flagship.location}` : flagship.location,
          href: flagshipHref,
        } : undefined}
      />
      <CompanyIntro {...homeAbout} />
      <ServicesIndex
        {...homeServicesIntro}
        services={services.map(({ id, title, description, href }) => ({ id, title, description, href }))}
      />
      <LsfHighlight {...homeLsf} />
      {flagship && (
        <HomeProjects
          {...homeProjectsIntro}
          featuredLabel={homeFlagshipProject.eyebrow}
          ctaLabel={homeFlagshipProject.ctaLabel}
          renderLabel={projectLabels.render}
          featured={flagship}
          featuredImage={{
            src: homeFlagshipProject.image,
            alt: homeFlagshipProject.imageAlt,
            caption: homeFlagshipProject.imageCaption,
          }}
          others={otherProjects}
          locale={locale}
        />
      )}
      <SustainabilityHighlight {...homeSustainability} />
      <Cta {...homeCta} variant="navy" />
    </>
  );
}
