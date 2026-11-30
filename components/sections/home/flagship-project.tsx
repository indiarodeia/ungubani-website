import Image from "next/image";
import Link from "next/link";

import styles from "./flagship-project.module.css";

type FlagshipProjectProps = {
  eyebrow: string;
  name: string;
  location: string;
  category?: string;
  description: string;
  facts: readonly { label: string; value: string }[];
  ctaLabel: string;
  ctaHref: string;
  viewAllLabel: string;
  viewAllHref: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  focalPoint?: string;
};

export function FlagshipProject({
  eyebrow,
  name,
  location,
  category,
  description,
  facts,
  ctaLabel,
  ctaHref,
  viewAllLabel,
  viewAllHref,
  image,
  imageAlt = "",
  imageCaption,
  focalPoint = "50% 50%",
}: FlagshipProjectProps) {
  return (
    <section className={styles.section} aria-labelledby="home-flagship-title">
      <div className="editorial-shell editorial-grid">
        <header className={styles.header}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="home-flagship-title" className={`editorial-heading ${styles.title}`}>{name}</h2>
          <p className={styles.meta}>
            {[category, location].filter(Boolean).join(" · ")}
          </p>
        </header>

        {image && (
          <figure className={styles.figure}>
            <Link href={ctaHref} className={styles.frame} tabIndex={-1} aria-hidden>
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1792px) 1650px, 92vw"
                className={styles.image}
                style={{ objectPosition: focalPoint }}
              />
            </Link>
            {imageCaption && <figcaption className={styles.caption}>{imageCaption}</figcaption>}
            <span className="sr-only">{imageAlt}</span>
          </figure>
        )}

        <div className={styles.copy}>
          <p className={styles.description}>{description}</p>
          <div className={styles.links}>
            <Link href={ctaHref} className="editorial-text-link">{ctaLabel}</Link>
            <Link href={viewAllHref} className={`editorial-text-link ${styles.secondary}`}>{viewAllLabel}</Link>
          </div>
        </div>
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

      </div>
    </section>
  );
}
