import Image from "next/image";
import Link from "next/link";

import { LoopVideo } from "@/components/shared/loop-video";

import styles from "./lsf-highlight.module.css";

type LsfHighlightProps = {
  eyebrow: string;
  headline: readonly [string, string];
  description: string;
  pillars: readonly { title: string; description: string }[];
  image: { src: string; alt: string; caption?: string; video?: { src: string; poster: string } };
  ctaLabel: string;
  ctaHref: string;
};

export function LsfHighlight({
  eyebrow,
  headline,
  description,
  pillars,
  image,
  ctaLabel,
  ctaHref,
}: LsfHighlightProps) {
  return (
    <section className={styles.section} aria-labelledby="home-lsf-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.copy}>
          <p className={`editorial-eyebrow ${styles.eyebrow}`}>{eyebrow}</p>
          <h2 id="home-lsf-title" className={`editorial-heading ${styles.heading}`}>
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h2>
          <p className={styles.description}>{description}</p>
          <Link href={ctaHref} className={`editorial-text-link ${styles.link}`}>{ctaLabel}</Link>
        </div>

        <figure className={styles.figure}>
          <div className={styles.frame}>
            {image.video ? (
              <LoopVideo src={image.video.src} poster={image.video.poster} label={image.alt} className={styles.video} />
            ) : (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1792px) 620px, (min-width: 1024px) 36vw, 92vw"
                className={styles.image}
              />
            )}
          </div>
          {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
        </figure>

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
