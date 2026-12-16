import Image from "next/image";
import Link from "next/link";

import styles from "./editorial-hero.module.css";

// The render is cropped horizontally. Size the source for the frame height.
const renderSizes = "(min-width: 1792px) 1740px, (min-width: 1024px) 94vw, 145vw";

type EditorialHeroProps = {
  eyebrow: string;
  headline: readonly [string, string];
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  media?: {
    src: string;
    alt: string;
    name: string;
    caption: string;
    href: string;
  };
};

export function EditorialHero({
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  media,
}: EditorialHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id="home-title" className={styles.headline}>
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h1>
          <p className={styles.lead}>{subheadline}</p>

          <div className={styles.actions}>
            <Link className={styles.primaryAction} href={ctaHref}>
              {ctaLabel}
            </Link>
            <Link className={styles.secondaryAction} href={secondaryHref}>
              {secondaryLabel}
            </Link>
          </div>
        </div>

        {media && (
          <figure className={styles.figure}>
            <div className={styles.imageFrame}>
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes={renderSizes}
                loading="eager"
                fetchPriority="high"
                className={styles.image}
              />
            </div>
            <figcaption className={styles.caption}>
              <Link href={media.href}>{media.name}</Link>
              <span>{media.caption}</span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
