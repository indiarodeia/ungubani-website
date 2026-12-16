import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionTitle } from "@/components/shared/section-title";
import { ProjectCard } from "@/components/shared/project-card";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import { localeHref, type Locale } from "@/lib/locale";
import type { Project } from "@/content/types";

type FeaturedProjectsProps = {
  eyebrow: string;
  title: string;
  description: string;
  viewAllLabel: string;
  projects: Project[];
  locale: Locale;
};

const GRID_SLOTS = 3;

/**
 * Shows only real projects — never empty placeholder slots. With no projects
 * besides the flagship (which has its own section) the grid is not rendered.
 */
export function FeaturedProjects({
  eyebrow,
  title,
  description,
  viewAllLabel,
  projects,
  locale,
}: FeaturedProjectsProps) {
  if (projects.length === 0) return null;

  const [primary, ...secondary] = projects.slice(0, GRID_SLOTS);

  return (
    <section className="px-6 py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow={eyebrow} title={title} description={description} />
          <Link
            href={localeHref(locale, "/projects")}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {viewAllLabel}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          <Reveal className={cn(secondary.length ? "lg:col-span-2" : "lg:col-span-3")}>
            <ProjectCard project={primary} size="large" />
          </Reveal>
          {secondary.length > 0 && (
            <div className="flex flex-col gap-7">
              {secondary.map((project, index) => (
                <Reveal key={project.slug} delay={(index + 1) * 100}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
