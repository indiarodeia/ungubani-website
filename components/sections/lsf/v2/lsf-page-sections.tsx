import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

import type { LsfFaqItem, LsfSustainabilityConcept } from "@/content/types";
import { LoopVideo } from "@/components/shared/loop-video";
import { SplitTitle } from "./split-title";
import styles from "./lsf.module.css";

type HeroProps = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: { src: string; alt: string; caption?: string; video?: { src: string; poster: string } };
};

export function LsfPageHero({ eyebrow, headline, subheadline, ctaLabel, ctaHref, secondaryLabel, secondaryHref, image }: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="lsf-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.heroCopy}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h1 id="lsf-title" className={`editorial-heading ${styles.heroTitle}`}>
            <SplitTitle text={headline} />
          </h1>
          <p className={styles.heroIntro} data-animate="up" style={{ ["--delay" as string]: "180ms" }}>
            {subheadline}
          </p>
          <div className={styles.heroActions} data-animate="up" style={{ ["--delay" as string]: "260ms" }}>
            <Link href={ctaHref} className={styles.button}>
              {ctaLabel}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a href={secondaryHref} className="editorial-text-link">{secondaryLabel}</a>
          </div>
        </div>
        <figure className={styles.heroFigure}>
          <div className={styles.heroFrame} data-parallax>
            {image.video ? (
              <LoopVideo src={image.video.src} poster={image.video.poster} label={image.alt} className={styles.video} />
            ) : (
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 40vw, 92vw" className={styles.cover} />
            )}
          </div>
          {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}

type ArchitectureProps = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  imageCaption?: string;
  focalPoint?: string;
  sustainability: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    concepts: LsfSustainabilityConcept[];
  };
};

export function LsfArchitectureBand({ eyebrow, title, paragraphs, image, imageAlt, imageCaption, focalPoint, sustainability }: ArchitectureProps) {
  return (
    <section className={styles.architecture} aria-labelledby="lsf-architecture-title">
      <figure className={styles.bleed}>
        <div className={styles.bleedFrame} data-parallax>
          <Image src={image} alt={imageAlt} fill sizes="100vw" className={styles.cover} style={{ objectPosition: focalPoint }} />
          <div className={styles.bleedOverlay}>
            <div className="editorial-shell">
              <p className={`editorial-eyebrow ${styles.onDark}`}>{eyebrow}</p>
              <h2 id="lsf-architecture-title" className={`editorial-heading ${styles.bleedTitle}`}>
                <SplitTitle text={title} />
              </h2>
            </div>
          </div>
        </div>
        {imageCaption && <figcaption className={`editorial-shell ${styles.caption}`}>{imageCaption}</figcaption>}
      </figure>

      <div className={`editorial-shell editorial-grid ${styles.architectureBody}`}>
        <div className={styles.architectureText} data-animate="up">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.sustainHead}>
          <p className="editorial-eyebrow">{sustainability.eyebrow}</p>
          <h2 className={`editorial-heading ${styles.h2}`}>
            <SplitTitle text={sustainability.title} />
          </h2>
        </div>
        <div className={styles.sustainText} data-animate="up">
          {sustainability.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ol className={styles.concepts} data-animate="stagger">
          {sustainability.concepts.map((concept, index) => (
            <li key={concept.title} className={styles.concept}>
              <span aria-hidden className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className={styles.conceptTitle}>{concept.title}</h3>
              <p>{concept.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type AzoresProps = { eyebrow: string; title: string; paragraphs: string[] };

export function LsfAzoresStatement({ eyebrow, title, paragraphs }: AzoresProps) {
  return (
    <section className={styles.azores} aria-labelledby="lsf-azores-title">
      <div aria-hidden className={styles.azoresTexture} />
      <div className="editorial-shell editorial-grid">
        <p className={`editorial-eyebrow ${styles.azoresEyebrow}`}>{eyebrow}</p>
        <h2 id="lsf-azores-title" className={`editorial-heading ${styles.azoresTitle}`}>
          {title}
        </h2>
        <div className={styles.azoresText} data-animate="stagger">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

type FaqProps = { eyebrow: string; title: string; items: LsfFaqItem[] };

export function LsfFaqEditorial({ eyebrow, title, items }: FaqProps) {
  return (
    <section className={styles.faq} aria-labelledby="lsf-faq-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.faqHead}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="lsf-faq-title" className={`editorial-heading ${styles.h2}`}>{title}</h2>
        </div>
        <div className={styles.faqList} data-animate="stagger">
          {items.map((item, index) => (
            <details key={item.question} name="lsf-faq" className={styles.faqItem}>
              <summary className={styles.faqSummary}>
                <span aria-hidden className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.faqQuestion}>{item.question}</span>
                <Plus aria-hidden className={styles.faqIcon} />
              </summary>
              <p className={styles.faqAnswer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
