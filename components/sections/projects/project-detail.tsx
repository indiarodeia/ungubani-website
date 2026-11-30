import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import type { Project } from "@/content/types";
import { localeHref, type Locale } from "@/lib/locale";

import styles from "./project-detail.module.css";

type ProjectDetailProps = {
  project: Project;
  locale: Locale;
  labels: { back: string; facts: string; render: string };
};

export function ProjectDetail({ project, locale, labels }: ProjectDetailProps) {
  const { cover, coverAlt, location, category, name, summary, facts, sections, relatedLink, gallery } = project;

  return (
    <article>
      <header className={styles.header}>
        <div className="editorial-shell editorial-grid">
          <Link href={localeHref(locale, "/projects")} className={styles.back}>
            <ArrowLeft aria-hidden className={styles.backIcon} />
            {labels.back}
          </Link>
          <div className={styles.headerCopy}>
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

      {gallery && gallery.length > 0 && (
        <div className={`editorial-shell ${styles.gallery}`}>
          {gallery.map((item) => (
            <figure key={item.src} className={styles.galleryItem}>
              <div className={styles.galleryFrame}>
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 66vw, 92vw" className={styles.image} />
              </div>
              {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}
