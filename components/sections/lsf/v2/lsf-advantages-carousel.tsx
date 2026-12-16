"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { LsfAdvantage } from "@/content/types";
import { LsfAdvantageIllustration } from "@/components/shared/lsf-illustrations";
import styles from "./lsf.module.css";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: LsfAdvantage[];
};

export function LsfAdvantagesCarousel({ eyebrow, title, description, prevLabel, nextLabel, items }: Props) {
  const track = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const update = () => {
      const max = node.scrollWidth - node.clientWidth;
      setProgress(max > 0 ? node.scrollLeft / max : 1);
    };
    update();
    node.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const node = track.current;
    if (!node) return;
    const card = node.querySelector("li");
    const amount = card ? card.getBoundingClientRect().width + 24 : node.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * amount, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className={styles.advantages} aria-labelledby="lsf-advantages-title">
      <div className={`editorial-shell editorial-grid ${styles.advantagesHead}`}>
        <div className={styles.advantagesTitleBox}>
          <p className={`editorial-eyebrow ${styles.onDark}`}>{eyebrow}</p>
          <h2 id="lsf-advantages-title" className={`editorial-heading ${styles.h2} ${styles.onDarkHeading}`}>{title}</h2>
        </div>
        <div className={styles.advantagesMeta}>
          <p>{description}</p>
          <div className={styles.carouselButtons}>
            <button type="button" onClick={() => step(-1)} disabled={progress <= 0.01} aria-label={prevLabel}>
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={() => step(1)} disabled={progress >= 0.99} aria-label={nextLabel}>
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <ol ref={track} className={styles.track} tabIndex={0} aria-label={title} data-animate="stagger">
        {items.map((item, index) => (
          <li key={item.title} className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
              <LsfAdvantageIllustration index={index} className={styles.cardIcon} />
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.description}</p>
          </li>
        ))}
      </ol>

      <div className="editorial-shell">
        <div className={styles.trackProgress} aria-hidden>
          <span style={{ transform: `scaleX(${0.18 + progress * 0.82})` }} />
        </div>
      </div>
    </section>
  );
}
