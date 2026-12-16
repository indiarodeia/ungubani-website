import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { Hero } from "@/components/shared/hero";
import { ProjectCard } from "@/components/shared/project-card";

type PageProps = {
  params: Promise<{ locale: string }>;
};

/** Below this many projects the page adds a short "more coming soon" line. */
const FULL_GRID = 3;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).projects.projectsMeta, "/projects", locale);
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const {
    projects: { projectsHero, projects, projectsComingSoon },
  } = getDictionary(locale);
  const [single] = projects.length === 1 ? projects : [];

  return (
    <>
      <Hero {...projectsHero} size="compact" />
      <section className="px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          {single ? (
            <div className="flex flex-col gap-6">
              <ProjectCard project={single} size="large" />
              {single.summary && (
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {single.summary}
                </p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
          {projects.length < FULL_GRID && (
            <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground uppercase">
              {projectsComingSoon}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
