"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Progress (0…1) of an element through the viewport.
 * - "sticky": 0 when its top reaches the top of the viewport, 1 when its
 *   bottom reaches the bottom (for tall sections with a sticky child).
 * - "through": 0 when its top enters from below, 1 when its centre passes
 *   the top third of the viewport.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, mode: "sticky" | "through" = "sticky") {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(id);
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      let value: number;
      if (mode === "sticky") {
        const distance = rect.height - vh;
        value = distance > 0 ? -rect.top / distance : rect.top < vh / 2 ? 1 : 0;
      } else {
        value = (vh - rect.top) / (vh * 0.75 + rect.height / 2);
      }
      setProgress(Math.max(0, Math.min(1, value)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, mode]);

  return progress;
}
