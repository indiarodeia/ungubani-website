import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/content/types";
import { localeHref, type Locale } from "@/lib/locale";
import { projectPath } from "@/lib/projects";

import styles from "./project-card.module.css";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  renderLabel: string;
  as?: "h2" | "h3";
  size?: "large" | "default";
};

/** Editorial project entry: image first, then meta, name and summary below. */
export function ProjectCard({ project, locale, renderLabel, as: Heading = "h2", size = "default" }: ProjectCardProps) {
  const { cover } = project;

  return (
    <Link
      href={localeHref(locale, projectPath(project.slug))}
      className={cn(styles.card, size === "large" && styles.large)}
    >
      <div className={styles.frame}>
        {cover && (
          <Image
            src={cover.src}
            alt=""
            fill
            sizes={size === "large" ? "(min-width: 1792px) 1650px, 92vw" : "(min-width: 1024px) 30vw, 92vw"}
            className={styles.image}
            style={{ objectPosition: "68% 55%" }}
          />
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          {[project.category, project.location].filter(Boolean).join(" · ")}
          {cover?.kind === "render" && <span className={styles.badge}>{renderLabel}</span>}
        </p>
        <Heading className={styles.title}>
          {project.name}
          <ArrowUpRight aria-hidden className={styles.arrow} />
        </Heading>
        <p className={styles.summary}>{project.summary}</p>
      </div>
    </Link>
  );
}
