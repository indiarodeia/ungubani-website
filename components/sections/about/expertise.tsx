import Link from "next/link";

import type { Service } from "@/content/types";

import styles from "./about.module.css";

type ExpertiseProps = {
  eyebrow?: string;
  title: string;
  description: string;
  services: Service[];
  linkLabel?: string;
  hrefFor?: (href: string) => string;
};

export function Expertise({ eyebrow, title, description, services, linkLabel, hrefFor = (href) => href }: ExpertiseProps) {
  return (
    <section className={styles.expertise} aria-labelledby="about-expertise">
      <div className="editorial-shell editorial-grid">
        <header className={styles.expertiseHeader}>
          {eyebrow && <p className="editorial-eyebrow">{eyebrow}</p>}
          <h2 id="about-expertise" className="editorial-heading">{title}</h2>
          <p className={styles.expertiseIntro}>{description}</p>
        </header>
        <ol className={styles.expertiseList} data-animate="stagger">
          {services.map((service, index) => (
            <li key={service.id} className={styles.expertiseItem}>
              <span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className={styles.expertiseTitle}>{service.title}</h3>
              <p className={styles.expertiseText}>{service.description}</p>
              {service.href && linkLabel && (
                <Link href={hrefFor(service.href)} className={`editorial-text-link ${styles.expertiseLink}`}>{linkLabel}</Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
