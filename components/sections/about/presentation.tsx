import Image from "next/image";
import Link from "next/link";

import styles from "./about.module.css";

type PresentationProps = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
};

export function Presentation({
  eyebrow,
  title,
  paragraphs,
  ctaLabel,
  ctaHref,
  image,
  imageAlt = "",
  imageCaption,
}: PresentationProps) {
  return (
    <section className={styles.role} aria-labelledby="about-role">
      <div className="editorial-shell editorial-grid">
        {image && (
          <figure className={styles.roleFigure}>
            <div className={styles.roleFrame}>
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 52vw, 92vw"
                className={styles.cover}
                style={{ objectPosition: "68% 55%" }}
              />
            </div>
            {imageCaption && <figcaption className={styles.caption}>{imageCaption}</figcaption>}
          </figure>
        )}
        <div className={styles.roleCopy}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="about-role" className={`editorial-heading ${styles.roleTitle}`}>{title}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.roleText}>{paragraph}</p>
          ))}
          <Link href={ctaHref} className="editorial-text-link">{ctaLabel}</Link>
        </div>
      </div>
    </section>
  );
}
