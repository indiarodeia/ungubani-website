import Image from "next/image";
import Link from "next/link";

import styles from "./sustainability-highlight.module.css";

type SustainabilityHighlightProps = {
  eyebrow: string;
  headline: readonly [string, string];
  description: string;
  pillars: readonly string[];
  image: { src: string; alt: string; caption?: string };
  ctaLabel: string;
  ctaHref: string;
};

export function SustainabilityHighlight({
  eyebrow,
  headline,
  description,
  pillars,
  image,
  ctaLabel,
  ctaHref,
}: SustainabilityHighlightProps) {
  return (
    <section className={styles.section} aria-labelledby="home-sustainability-title">
      <div className="editorial-shell editorial-grid">
        <header className={styles.header}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="home-sustainability-title" className="editorial-heading">
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h2>
        </header>

        <div className={styles.body}>
          <p className={styles.description}>{description}</p>
          <ol className={styles.pillars} data-animate="stagger">
            {pillars.map((pillar, index) => (
              <li key={pillar} className={styles.pillar}>
                <span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span>{pillar}</span>
              </li>
            ))}
          </ol>
          <Link href={ctaHref} className="editorial-text-link">{ctaLabel}</Link>
        </div>

        <figure className={styles.figure}>
          <div className={styles.frame}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1792px) 760px, (min-width: 1024px) 44vw, 92vw"
              className={styles.image}
            />
          </div>
          {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
