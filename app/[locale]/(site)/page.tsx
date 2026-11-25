import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, localeHref, type Locale } from "@/lib/locale";
import { getPublishedProjects, projectPath } from "@/lib/projects";
import { getDictionary } from "@/content/dictionaries";
import { primeInfinitySlug } from "@/content/project-catalog";
import { Hero } from "@/components/shared/hero";
import { Cta } from "@/components/shared/cta";
import { CompanyIntro } from "@/components/sections/home/company-intro";
import { ServicesIndex } from "@/components/sections/home/services-index";
import { ExpertiseMarquee } from "@/components/sections/home/expertise-marquee";
import { FeaturedProjects } from "@/components/sections/home/featured-projects";
import { FlagshipProject } from "@/components/sections/home/flagship-project";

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
      homeExpertiseMarquee,
      homeProjectsIntro,
      homeFlagshipProject,
      homeCta,
    },
    services: { services },
    projects: { projectLabels },
  } = getDictionary(locale);

  const projects = getPublishedProjects(locale);
  const flagship = projects.find((project) => project.slug === primeInfinitySlug);
  const gridProjects = projects.filter((project) => project.featured && project !== flagship);
  const cover = flagship?.cover;
  const isRender = cover?.kind === "render";
  const specialisms = services.map((service) => service.title);

  return (
    <>
      <Hero
        {...homeHero}
        image={cover?.src}
        imageCaption={isRender && flagship ? `${projectLabels.render} · ${flagship.name}` : undefined}
        size="full"
      />
      <CompanyIntro {...homeAbout} />
      <ServicesIndex {...homeServicesIntro} locale={locale} />
      <ExpertiseMarquee items={specialisms} srLabel={homeExpertiseMarquee.srLabel} />
      {flagship && (
        <FlagshipProject
          {...homeFlagshipProject}
          name={flagship.name}
          location={flagship.location}
          description={flagship.summary}
          ctaHref={localeHref(locale, projectPath(flagship.slug))}
          image={cover?.src}
          imageAlt={flagship.coverAlt}
          imageCaption={isRender ? projectLabels.render : undefined}
          focalPoint="68% 55%"
        />
      )}
      <FeaturedProjects
        {...homeProjectsIntro}
        renderLabel={projectLabels.render}
        projects={gridProjects}
        locale={locale}
      />
      <Cta {...homeCta} variant="navy" />
    </>
  );
}
