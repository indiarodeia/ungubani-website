"use client";

import { useEffect, useRef, useState } from "react";

import type { LsfSystemLayer } from "@/content/types";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { SplitTitle } from "./split-title";
import styles from "./lsf.module.css";

type Props = {
  intro: { eyebrow: string; title: string; paragraphs: string[] };
  eyebrow: string;
  title: string;
  description: string;
  disclaimer: string;
  layerLabel: string;
  layers: LsfSystemLayer[];
};

/* Cross-section of a wall, exterior (left) to interior (right). */
const BANDS = [
  { x: 40, w: 18, fill: "var(--ink)" },
  { x: 58, w: 26, fill: "var(--steel)" },
  { x: 84, w: 92, fill: "url(#lsf-eps)" },
  { x: 176, w: 34, fill: "url(#lsf-steel)" },
  { x: 210, w: 104, fill: "url(#lsf-wool)" },
  { x: 314, w: 26, fill: "var(--paper)" },
];

export function LsfLayers({ intro, eyebrow, title, description, disclaimer, layerLabel, layers }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref, "sticky");
  const count = layers.length;
  // The scroll-driven assembly only runs where the section is sticky (wide
  // screens, motion allowed); elsewhere the wall is shown complete.
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    const sync = () => setInteractive(query.matches);
    const id = requestAnimationFrame(sync);
    query.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(id);
      query.removeEventListener("change", sync);
    };
  }, []);
  // Each layer gets an equal share of the scroll; the last share holds the assembled wall.
  const active = interactive ? Math.min(count - 1, Math.floor(progress * (count + 0.6))) : count - 1;

  return (
    <section id="sistema" className={styles.system} aria-labelledby="lsf-system-title">
      <div className={`editorial-shell editorial-grid ${styles.systemIntro}`}>
        <div className={styles.systemIntroHead}>
          <p className="editorial-eyebrow">{intro.eyebrow}</p>
          <h2 className={`editorial-heading ${styles.h2}`}>
            <SplitTitle text={intro.title} />
          </h2>
        </div>
        <div className={styles.systemIntroText} data-animate="stagger">
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div ref={ref} className={styles.layersTrack} style={{ ["--layers" as string]: count }}>
        <div className={styles.layersSticky}>
          <div className={`editorial-shell editorial-grid ${styles.layersGrid}`}>
            <div className={styles.layersCopy}>
              <p className="editorial-eyebrow">{eyebrow}</p>
              <h2 id="lsf-system-title" className={`editorial-heading ${styles.h3title}`}>{title}</h2>
              <p className={styles.layersDescription}>{description}</p>
              <ol className={styles.layerList}>
                {layers.map((layer, index) => (
                  <li
                    key={layer.label}
                    className={styles.layerItem}
                    data-state={!interactive || index < active ? "done" : index === active ? "active" : "next"}
                    aria-current={interactive && index === active ? "step" : undefined}
                  >
                    <span className={styles.index}>
                      <span className="sr-only">{layerLabel} </span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {layer.label}
                  </li>
                ))}
              </ol>
              <p className={styles.disclaimer}>{disclaimer}</p>
            </div>

            <div className={styles.layersVisual} aria-hidden>
              <svg viewBox="0 0 380 460" className={styles.wallSvg}>
                <defs>
                  <pattern id="lsf-eps" width="10" height="10" patternUnits="userSpaceOnUse">
                    <rect width="10" height="10" fill="#dfe6ec" />
                    <circle cx="3" cy="3" r="1.2" fill="#9fb4c7" />
                    <circle cx="8" cy="8" r="1" fill="#9fb4c7" />
                  </pattern>
                  <pattern id="lsf-wool" width="24" height="16" patternUnits="userSpaceOnUse">
                    <rect width="24" height="16" fill="#efe9dc" />
                    <path d="M0 8 Q6 0 12 8 T24 8" fill="none" stroke="#c9b98f" strokeWidth="1.2" />
                  </pattern>
                  <pattern id="lsf-steel" width="34" height="460" patternUnits="userSpaceOnUse">
                    <rect width="34" height="460" fill="#c9d1d8" />
                    <rect x="0" width="4" height="460" fill="#8c99a5" />
                    <rect x="30" width="4" height="460" fill="#8c99a5" />
                  </pattern>
                </defs>
                {BANDS.slice(0, count).map((band, index) => {
                  const shown = index <= active;
                  const isActive = interactive && index === active;
                  return (
                    <g
                      key={band.x}
                      className={styles.band}
                      style={{
                        transform: shown ? "translateX(0)" : `translateX(${60 + index * 6}px)`,
                        opacity: shown ? (isActive || active === count - 1 ? 1 : 0.55) : 0,
                      }}
                    >
                      <rect x={band.x} y="20" width={band.w} height="420" fill={band.fill} stroke="var(--atlantic)" strokeWidth="0.75" />
                      {isActive && (
                        <rect x={band.x - 3} y="14" width={band.w + 6} height="432" fill="none" stroke="var(--steel)" strokeWidth="1.5" strokeDasharray="4 4" />
                      )}
                    </g>
                  );
                })}
                <text x="40" y="456" className={styles.svgLabel}>EXT</text>
                <text x="340" y="456" textAnchor="end" className={styles.svgLabel}>INT</text>
              </svg>
              <div className={styles.layersProgress}>
                <span style={{ transform: `scaleX(${(active + 1) / count})` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
