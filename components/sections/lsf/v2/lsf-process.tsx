"use client";

import { useRef } from "react";

import type { LsfProcessStage } from "@/content/types";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { SplitTitle } from "./split-title";
import styles from "./lsf.module.css";

type Props = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  processLabel: string;
  stages: LsfProcessStage[];
  team: { title: string; description: string };
};

export function LsfProcess({ eyebrow, title, paragraphs, processLabel, stages, team }: Props) {
  const ref = useRef<HTMLOListElement>(null);
  const progress = useScrollProgress(ref, "through");
  const reached = Math.round(progress * stages.length);

  return (
    <section className={styles.process} aria-labelledby="lsf-process-title">
      <div className="editorial-shell editorial-grid">
        <div className={styles.processHead}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="lsf-process-title" className={`editorial-heading ${styles.h2}`}>
            <SplitTitle text={title} />
          </h2>
        </div>
        <div className={styles.processText} data-animate="stagger">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className={`editorial-eyebrow ${styles.processLabel}`}>{processLabel}</p>
        <ol ref={ref} className={styles.timeline} style={{ ["--stages" as string]: stages.length }}>
          <span aria-hidden className={styles.timelineLine}>
            <span style={{ transform: `scaleX(${progress})` }} />
          </span>
          {stages.map((stage, index) => (
            <li key={stage.title} className={styles.stage} data-reached={index < reached ? "true" : undefined}>
              <span aria-hidden className={styles.stageDot} />
              <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.stageTitle}>{stage.title}</span>
            </li>
          ))}
        </ol>

        <aside className={styles.team} data-animate="up">
          <h3 className={styles.teamTitle}>
            <SplitTitle text={team.title} />
          </h3>
          <p>{team.description}</p>
        </aside>
      </div>
    </section>
  );
}
