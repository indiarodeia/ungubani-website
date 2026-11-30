import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import styles from "./cta.module.css";

type CtaProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  buttonLabel: string;
  buttonHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "navy" | "light";
};

export function Cta({
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonHref,
  secondaryLabel,
  secondaryHref,
  variant = "navy",
}: CtaProps) {
  return (
    <section className={cn(styles.section, variant === "navy" ? styles.navy : styles.light)}>
      <div className="editorial-shell editorial-grid">
        <div className={styles.copy}>
          {eyebrow && <p className={`editorial-eyebrow ${styles.eyebrow}`}>{eyebrow}</p>}
          <h2 className={styles.heading}>{heading}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <div className={styles.actions}>
          <Link href={buttonHref} className={styles.button}>
            <span>{buttonLabel}</span>
            <ArrowRight aria-hidden className={styles.arrow} />
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className={`editorial-text-link ${styles.secondary}`}>
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
