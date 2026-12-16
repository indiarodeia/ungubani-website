"use client";

import { useEffect, useRef } from "react";

type LoopVideoProps = {
  src: string;
  poster: string;
  label: string;
  className?: string;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Short silent loop of real site footage. Plays only when visible and
 * stays on the poster frame for visitors who prefer reduced motion.
 */
export function LoopVideo({ src, poster, label, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={`${basePath}${src}`}
      poster={`${basePath}${poster}`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}
