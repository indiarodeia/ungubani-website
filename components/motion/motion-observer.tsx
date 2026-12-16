"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One observer for the whole site. Elements matched by `ANIMATED` start
 * hidden through CSS (only when the `js` class is on <html>, set inline
 * before paint) and receive `is-in` when they enter the viewport.
 * `[data-parallax]` elements get a `--parallax` custom property (-1…1)
 * tied to their position in the viewport.
 */
const ANIMATED = [
  "main [data-animate]",
  "main .editorial-eyebrow",
  "main .editorial-heading",
  "main figure",
].join(",");

export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(ANIMATED)).filter(
      (node) => !node.classList.contains("is-in"),
    );

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      parallax.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return;
        const center = rect.top + rect.height / 2;
        const value = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
        node.style.setProperty("--parallax", value.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (parallax.length && !reduce.matches) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    root.classList.add("motion-ready");

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
