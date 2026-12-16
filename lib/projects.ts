import { getDictionary } from "@/content/dictionaries";
import { publishedProjects, type PublishedProjectSlug } from "@/content/project-catalog";
import type { Project } from "@/content/types";
import type { Locale } from "@/lib/locale";

export const publishedProjectSlugs = Object.keys(publishedProjects) as PublishedProjectSlug[];

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}

export function getPublishedProjects(locale: Locale): Project[] {
  const { projectCopy } = getDictionary(locale).projects;

  return publishedProjectSlugs.map((slug) => ({
    ...publishedProjects[slug],
    ...projectCopy[slug],
    slug,
  }));
}
