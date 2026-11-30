import Image from "next/image";
import Link from "next/link";

import styles from "./sustainability.module.css";

type Headline = readonly [string, string];
type Figure = { src: string; alt: string; caption?: string };

export function SustainabilityHero({
  eyebrow,
  headline,
  intro,
  image,
}: {
  eyebrow: string;
  headline: Headline;
  intro: string;
  image: Figure;
}) {
  return (
    <section className={styles.hero} aria-labelledby="sustainability-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.heroCopy}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h1 id="sustainability-title" className={`editorial-heading ${styles.heroTitle}`}>
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h1>
        </div>
        <p className={styles.heroIntro}>{intro}</p>
        <figure className={styles.heroFigure}>
          <div className={styles.heroFrame}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1792px) 1650px, 92vw"
              className={styles.cover}
            />
          </div>
          {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}

export function SustainabilityApproach({
  eyebrow,
  statement,
  paragraphs,
}: {
  eyebrow: string;
  statement: string;
  paragraphs: readonly string[];
}) {
  return (
    <section className={styles.approach} aria-labelledby="sustainability-approach">
      <div className="editorial-shell editorial-grid">
        <p id="sustainability-approach" className={`editorial-eyebrow ${styles.approachEyebrow}`}>{eyebrow}</p>
        <p className={styles.statement}>{statement}</p>
        <div className={styles.approachText}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SustainabilityPillars({
  eyebrow,
  headline,
  pillars,
}: {
  eyebrow: string;
  headline: Headline;
  pillars: readonly { title: string; description: string }[];
}) {
  return (
    <section className={styles.pillarsSection} aria-labelledby="sustainability-pillars">
      <div className="editorial-shell editorial-grid">
        <header className={styles.pillarsHeader}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="sustainability-pillars" className="editorial-heading">
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h2>
        </header>
        <ol className={styles.pillars} data-animate="stagger">
          {pillars.map((pillar, index) => (
            <li key={pillar.title} className={styles.pillar}>
              <span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarText}>{pillar.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SustainabilityExample({
  eyebrow,
  title,
  description,
  facts,
  note,
  image,
  ctaLabel,
  ctaHref,
}: {
  eyebrow: string;
  title: string;
  description: string;
  facts: readonly string[];
  note: string;
  image: Figure;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className={styles.example} aria-labelledby="sustainability-example">
      <div className="editorial-shell editorial-grid">
        <figure className={styles.exampleFigure}>
          <div className={styles.exampleFrame}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1792px) 900px, (min-width: 1024px) 52vw, 92vw"
              className={styles.cover}
            />
          </div>
          {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
        </figure>
        <div className={styles.exampleCopy}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="sustainability-example" className={`editorial-heading ${styles.exampleTitle}`}>{title}</h2>
          <p className={styles.exampleDescription}>{description}</p>
          <ul className={styles.facts} data-animate="stagger">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <p className={styles.note}>{note}</p>
          <Link href={ctaHref} className="editorial-text-link">{ctaLabel}</Link>
        </div>
      </div>
    </section>
  );
}
