import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/content/types";
import { localeHref, type Locale } from "@/lib/locale";
import { projectPath } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  renderLabel: string;
  as?: "h2" | "h3";
  size?: "large" | "default";
};

export function ProjectCard({ project, locale, renderLabel, as: Heading = "h2", size = "default" }: ProjectCardProps) {
  const isLarge = size === "large";
  const { cover } = project;

  return (
    <Link
      href={localeHref(locale, projectPath(project.slug))}
      className="group relative block w-full overflow-hidden bg-primary outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <div
        className={cn(
          "relative w-full",
          isLarge ? "aspect-4/3 lg:aspect-16/9" : "aspect-4/5",
        )}
      >
        {cover && (
          <Image
            src={cover.src}
            alt={project.coverAlt ?? ""}
            fill
            sizes={isLarge ? "(min-width: 1152px) 1152px, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover saturate-[.9] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/15 to-transparent transition-opacity duration-500 group-hover:from-primary/95" />
        {cover?.kind === "render" && (
          <span className="absolute top-4 right-4 bg-primary px-3 py-1.5 text-xs text-primary-foreground">
            {renderLabel}
          </span>
        )}

        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5",
            isLarge && "p-7 lg:p-8",
          )}
        >
          <div className="flex flex-col gap-1 transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <span className="text-xs font-medium tracking-[0.15em] text-primary-foreground/70 uppercase">
              {project.category} · {project.location}
            </span>
            <Heading
              className={cn(
                "font-heading font-medium text-primary-foreground",
                isLarge ? "text-2xl sm:text-3xl" : "text-lg",
              )}
            >
              {project.name}
            </Heading>
          </div>
          <ArrowUpRight aria-hidden className="size-5 shrink-0 text-primary-foreground" />
        </div>
      </div>
    </Link>
  );
}
