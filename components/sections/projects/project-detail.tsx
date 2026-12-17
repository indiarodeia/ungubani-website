import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import type { Project } from "@/content/types";
import { localeHref, type Locale } from "@/lib/locale";

import { LoopVideo } from "@/components/shared/loop-video";

import { ProjectGallery } from "./project-gallery";
import styles from "./project-detail.module.css";

type ProjectDetailProps = {
  project: Project;
  locale: Locale;
  labels: {
    back: string;
    facts: string;
    render: string;
    gallery: string;
    galleryOpen: string;
    galleryCount: string;
    galleryClose: string;
    galleryPrev: string;
    galleryNext: string;
  };
};

export function ProjectDetail({ project, locale, labels }: ProjectDetailProps) {
  const { cover, coverAlt, location, category, name, summary, facts, sections, relatedLink, gallery, galleryNote, plans, logo, video } = project;

  return (
    <article>
      <header className={styles.header}>
        <div className="editorial-shell editorial-grid">
          <Link href={localeHref(locale, "/projects")} className={styles.back}>
            <ArrowLeft aria-hidden className={styles.backIcon} />
            {labels.back}
          </Link>
          <div className={styles.headerCopy}>
            {logo && (
              <Image
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                className={styles.logo}
              />
            )}
            <p className="editorial-eyebrow">{[category, location].filter(Boolean).join(" · ")}</p>
            <h1 className={`editorial-heading ${styles.title}`}>{name}</h1>
          </div>
          <p className={styles.summary}>{summary}</p>
        </div>
      </header>

      {cover && (
        <figure className={`editorial-shell ${styles.cover}`}>
          <div className={styles.coverFrame}>
            <Image
              src={cover.src}
              alt={coverAlt ?? name}
              fill
              priority
              sizes="(min-width: 1792px) 1650px, 92vw"
              className={styles.image}
              style={{ objectPosition: "68% 55%" }}
            />
          </div>
          {cover.kind === "render" && <figcaption className={styles.caption}>{labels.render}</figcaption>}
        </figure>
      )}

      <div className={`editorial-shell editorial-grid ${styles.body}`}>
        <section className={styles.facts} aria-labelledby="project-facts">
          <h2 id="project-facts" className="editorial-eyebrow">{labels.facts}</h2>
          <dl>
            {facts.map(({ label, value }) => (
              <div key={label} className={styles.fact}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={styles.sections}>
          {sections.map(({ title, description }, index) => (
            <section key={title} className={styles.section}>
              <span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <h2 className={styles.sectionTitle}>{title}</h2>
              <p className={styles.sectionText}>{description}</p>
            </section>
          ))}
          {relatedLink && (
            <Link href={localeHref(locale, relatedLink.href)} className={`editorial-text-link ${styles.related}`}>
              {relatedLink.label}
            </Link>
          )}
        </div>
      </div>

      {video && (
        <section className={`editorial-shell editorial-grid ${styles.film}`} aria-labelledby="project-film">
          <h2 id="project-film" className={`editorial-eyebrow ${styles.filmTitle}`}>{video.title}</h2>
          <figure className={styles.filmFigure}>
            <div className={styles.filmFrame}>
              <LoopVideo src={video.src} poster={video.poster} label={video.alt} className={styles.filmVideo} />
            </div>
            <figcaption className={styles.caption}>{video.caption}</figcaption>
          </figure>
        </section>
      )}

      {gallery && gallery.length > 0 && (
        <ProjectGallery
          items={gallery}
          note={galleryNote}
          labels={{
            gallery: labels.gallery,
            open: labels.galleryOpen,
            count: labels.galleryCount,
            close: labels.galleryClose,
            prev: labels.galleryPrev,
            next: labels.galleryNext,
          }}
        />
      )}

      {plans && (
        <section className={`editorial-shell editorial-grid ${styles.plans}`} aria-labelledby="project-plans">
          <h2 id="project-plans" className={`editorial-eyebrow ${styles.plansTitle}`}>{plans.title}</h2>
          <figure className={styles.plansFigure}>
            <div className={styles.plansFrame}>
              <Image src={plans.src} alt={plans.alt} fill sizes="(min-width: 1024px) 58vw, 92vw" className={styles.plansImage} />
            </div>
            {plans.caption && <figcaption className={styles.caption}>{plans.caption}</figcaption>}
          </figure>
        </section>
      )}
    </article>
  );
}
