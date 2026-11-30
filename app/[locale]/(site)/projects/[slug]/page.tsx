import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/sections/projects/project-detail";
import { Cta } from "@/components/shared/cta";
import { getDictionary } from "@/content/dictionaries";
import { isLocale } from "@/lib/locale";
import { buildMetadata } from "@/lib/metadata";
import { getPublishedProjects, projectPath, publishedProjectSlugs } from "@/lib/projects";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjectSlugs.map((slug) => ({ slug }));
}

async function loadProject(params: PageProps["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const project = getPublishedProjects(locale).find((entry) => entry.slug === slug);
  if (!project) notFound();

  return { locale, project, labels: getDictionary(locale).projects.projectLabels };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, project, labels } = await loadProject(params);
  const { cover, coverAlt, name, slug, summary } = project;
  const alt = coverAlt ?? name;

  return buildMetadata({
    title: name,
    description: summary,
    image: cover ? {
      url: cover.src,
      alt: cover.kind === "render" ? `${labels.render} · ${alt}` : alt,
    } : null,
  }, projectPath(slug), locale);
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, project, labels } = await loadProject(params);

  const { homeCta } = getDictionary(locale).home;

  return (
    <>
      <ProjectDetail project={project} locale={locale} labels={labels} />
      <Cta {...homeCta} variant="navy" />
    </>
  );
}
