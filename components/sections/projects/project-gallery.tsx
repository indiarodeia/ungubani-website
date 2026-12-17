"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Images, X } from "lucide-react";

import styles from "./project-detail.module.css";

type GalleryItem = { src: string; alt: string; caption?: string; wide?: boolean; portrait?: boolean; featured?: boolean };

type ProjectGalleryProps = {
  items: GalleryItem[];
  note?: string;
  labels: { gallery: string; open: string; count: string; close: string; prev: string; next: string };
};

/**
 * A short selection on the page and every image in a full-screen viewer.
 * The viewer is a native <dialog>: Esc closes it, arrows move between images.
 */
export function ProjectGallery({ items, note, labels }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const featured = items.some((item) => item.featured) ? items.filter((item) => item.featured) : items;
  const hasMore = items.length > featured.length;

  const open = (at: number) => {
    setIndex(at);
    dialogRef.current?.showModal();
  };

  const step = useCallback(
    (delta: number) => setIndex((current) => (current + delta + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [step]);

  const current = items[index];

  return (
    <section className={`editorial-shell ${styles.gallerySection}`} aria-labelledby="project-gallery">
      <h2 id="project-gallery" className="editorial-eyebrow">{labels.gallery}</h2>
      <div className={styles.gallery}>
        {featured.map((item) => (
          <figure
            key={item.src}
            className={[styles.galleryItem, item.wide && styles.galleryWide, item.portrait && styles.galleryPortrait].filter(Boolean).join(" ")}
          >
            <button type="button" className={styles.galleryButton} onClick={() => open(items.indexOf(item))}>
              <span className={styles.galleryFrame}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={item.wide ? "(min-width: 1792px) 1650px, 92vw" : "(min-width: 1024px) 46vw, 92vw"}
                  className={styles.image}
                />
              </span>
            </button>
            {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <div className={styles.galleryFooter}>
        {hasMore && (
          <button type="button" className={styles.galleryOpen} onClick={() => open(0)}>
            <Images aria-hidden className="size-4" />
            {labels.open}
            <span className={styles.galleryOpenCount}>{items.length} {labels.count}</span>
          </button>
        )}
        {note && <p className={styles.galleryNote}>{note}</p>}
      </div>

      <dialog ref={dialogRef} className={styles.viewer} aria-label={labels.gallery}>
        <div className={styles.viewerBar}>
          <span className={styles.viewerCount} aria-live="polite">
            {index + 1} / {items.length}
          </span>
          <form method="dialog">
            <button type="submit" className={styles.viewerIcon} aria-label={labels.close}>
              <X aria-hidden className="size-5" />
            </button>
          </form>
        </div>
        {current && (
          <figure className={styles.viewerFigure}>
            <div className={styles.viewerFrame}>
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className={styles.viewerImage} />
            </div>
            {current.caption && <figcaption className={styles.viewerCaption}>{current.caption}</figcaption>}
          </figure>
        )}
        <button type="button" className={`${styles.viewerIcon} ${styles.viewerPrev}`} onClick={() => step(-1)} aria-label={labels.prev}>
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <button type="button" className={`${styles.viewerIcon} ${styles.viewerNext}`} onClick={() => step(1)} aria-label={labels.next}>
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </dialog>
    </section>
  );
}
