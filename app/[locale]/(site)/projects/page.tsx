import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { Hero } from "@/components/shared/hero";
import { ProjectCard } from "@/components/shared/project-card";
import { getPublishedProjects } from "@/lib/projects";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).projects.projectsMeta, "/projects", locale);
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const { projectsHero, projectLabels } = getDictionary(locale).projects;
  const projects = getPublishedProjects(locale);
  const hasOneProject = projects.length === 1;

  return (
    <>
      <Hero {...projectsHero} size="compact" />
      <section className="px-6 py-24">
        <div className={hasOneProject ? "mx-auto max-w-6xl" : "mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              renderLabel={projectLabels.render}
              size={hasOneProject ? "large" : "default"}
            />
          ))}
        </div>
      </section>
    </>
  );
}
