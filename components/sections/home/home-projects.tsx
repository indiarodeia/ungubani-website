import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { Project } from "@/content/types";
import { localeHref, type Locale } from "@/lib/locale";
import { projectPath } from "@/lib/projects";

import styles from "./home-projects.module.css";

type HomeProjectsProps = {
  eyebrow: string;
  title: string;
  viewAllLabel: string;
  featuredLabel: string;
  ctaLabel: string;
  renderLabel: string;
  featured: Project;
  featuredImage?: { src: string; alt: string; caption?: string };
  others: Project[];
  locale: Locale;
};

/** One projects section: the flagship large, the other works beside it, one call to action. */
export function HomeProjects({
  eyebrow,
  title,
  viewAllLabel,
  featuredLabel,
  ctaLabel,
  renderLabel,
  featured,
  featuredImage,
  others,
  locale,
}: HomeProjectsProps) {
  const featuredHref = localeHref(locale, projectPath(featured.slug));
  const image = featuredImage ?? (featured.cover ? { src: featured.cover.src, alt: featured.coverAlt ?? featured.name } : null);

  return (
    <section className={styles.section} aria-labelledby="home-projects-title">
      <div className="editorial-shell editorial-grid">
        <header className={styles.header}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="home-projects-title" className={`editorial-heading ${styles.title}`}>{title}</h2>
        </header>
        <Link href={localeHref(locale, "/projects")} className={styles.viewAll}>
          {viewAllLabel}
          <ArrowRight aria-hidden className="size-4" />
        </Link>

        <article className={styles.featured}>
          {image && (
            <Link href={featuredHref} className={styles.frame} tabIndex={-1} aria-hidden>
              <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 60vw, 92vw" className={styles.image} />
            </Link>
          )}
          {featuredImage?.caption && <p className={styles.caption}>{featuredImage.caption}</p>}
          <div className={styles.featuredBody}>
            <p className={styles.meta}>
              <span className={styles.badge}>{featuredLabel}</span>
              {[featured.category, featured.location].filter(Boolean).join(" · ")}
            </p>
            <h3 className={styles.featuredName}>
              <Link href={featuredHref}>{featured.name}</Link>
            </h3>
            <p className={styles.summary}>{featured.summary}</p>
            <Link href={featuredHref} className="editorial-text-link">{ctaLabel}</Link>
          </div>
        </article>

        {others.length > 0 && (
          <ul className={styles.others}>
            {others.map((project) => (
              <li key={project.slug}>
                <Link href={localeHref(locale, projectPath(project.slug))} className={styles.card}>
                  {project.cover && (
                    <span className={styles.cardFrame}>
                      <Image src={project.cover.src} alt="" fill sizes="(min-width: 1024px) 30vw, 92vw" className={styles.image} />
                    </span>
                  )}
                  <span className={styles.meta}>
                    {[project.category, project.location].filter(Boolean).join(" · ")}
                    {project.cover?.kind === "render" && <span className={styles.badge}>{renderLabel}</span>}
                  </span>
                  <span className={styles.cardName}>
                    {project.name}
                    <ArrowUpRight aria-hidden className={styles.arrow} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
