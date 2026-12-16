import Image from "next/image";

import styles from "./about.module.css";

export function AboutIntro({
  eyebrow,
  statement,
  paragraphs,
  credential,
}: {
  eyebrow: string;
  statement: string;
  paragraphs: readonly string[];
  credential?: { label: string; value: string; note: string };
}) {
  return (
    <section className={styles.intro} aria-labelledby="about-intro">
      <div className="editorial-shell editorial-grid">
        <p id="about-intro" className={`editorial-eyebrow ${styles.introEyebrow}`}>{eyebrow}</p>
        <p className={styles.statement}>{statement}</p>
        <div className={styles.introText}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {credential && (
          <div className={styles.credential} data-animate="up">
            <p className="editorial-eyebrow">{credential.label}</p>
            <p className={styles.credentialValue}>{credential.value}</p>
            <p className={styles.credentialNote}>{credential.note}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function AboutPeople({
  eyebrow,
  headline,
  paragraphs,
  photos,
  caption,
}: {
  eyebrow: string;
  headline: readonly [string, string];
  paragraphs: readonly string[];
  photos: readonly { src: string; alt: string }[];
  caption: string;
}) {
  return (
    <section className={styles.people} aria-labelledby="about-people">
      <div className="editorial-shell editorial-grid">
        <header className={styles.peopleCopy}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="about-people" className="editorial-heading">
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.peopleText}>{paragraph}</p>
          ))}
        </header>
        <figure className={styles.peopleFigure}>
          <div className={styles.photos}>
            {photos.map((photo, index) => (
              <div key={photo.src} className={index === 0 ? styles.photoMain : styles.photoSecondary}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 46vw"
                  className={styles.cover}
                />
              </div>
            ))}
          </div>
          <figcaption className={styles.caption}>{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
