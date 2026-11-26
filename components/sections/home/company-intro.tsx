import Image from "next/image";
import Link from "next/link";

import styles from "./company-intro.module.css";

type CompanyIntroProps = {
  eyebrow: string;
  headline: readonly [string, string];
  description: string;
  photoPlaceholder: string;
  ctaLabel: string;
  ctaHref: string;
  photo?: { src: string; alt: string; caption?: string };
};

export function CompanyIntro({
  eyebrow,
  headline,
  description,
  photoPlaceholder,
  ctaLabel,
  ctaHref,
  photo,
}: CompanyIntroProps) {
  return (
    <section className={styles.section} aria-labelledby="home-about-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.copy}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="home-about-title" className="editorial-heading">
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h2>
          <p className={styles.description}>{description}</p>
          <Link href={ctaHref} className="editorial-text-link">{ctaLabel}</Link>
        </div>

        <figure className={styles.figure}>
          <div className={styles.frame}>
            {photo ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1792px) 680px, (min-width: 1024px) 38vw, 92vw"
                className={styles.photo}
              />
            ) : (
              <p className={styles.placeholder}>{photoPlaceholder}</p>
            )}
          </div>
          {photo?.caption && <figcaption className={styles.caption}>{photo.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
