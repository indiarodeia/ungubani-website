import type { MetadataRoute } from "next";

import { siteUrl, allowIndexing } from "@/lib/site-url";
import { locales, localeHref } from "@/lib/locale";
import { projectPath, publishedProjectSlugs } from "@/lib/projects";

const routes = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/lsf", priority: 0.8 },
  { path: "/sustainability", priority: 0.7 },
  { path: "/projects", priority: 0.8 },
  ...publishedProjectSlugs.map((slug) => ({ path: projectPath(slug), priority: 0.7 })),
  { path: "/contact", priority: 0.6 },
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];

  const lastModified = new Date();

  return routes.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${siteUrl}${localeHref(locale, path)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((altLocale) => [altLocale, `${siteUrl}${localeHref(altLocale, path)}`]),
        ),
      },
    })),
  );
}
