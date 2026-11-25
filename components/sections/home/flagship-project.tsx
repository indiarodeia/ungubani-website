"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TechnicalGrid } from "@/components/shared/technical-grid";
import { cn } from "@/lib/utils";

type FlagshipProjectProps = {
  eyebrow: string;
  name: string;
  location: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  focalPoint?: string;
};

export function FlagshipProject({
  eyebrow,
  name,
  location,
  description,
  ctaLabel,
  ctaHref,
  image,
  imageAlt = "",
  imageCaption,
  focalPoint = "50% 50%",
}: FlagshipProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (settled) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSettled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [settled]);

  return (
    <section className="bg-background py-28">
      <div className="mx-4 sm:mx-6 lg:mx-10">
        <div
          ref={ref}
          className="relative flex aspect-4/3 min-h-[25rem] w-full items-end overflow-hidden bg-primary sm:aspect-16/10 lg:aspect-21/9"
        >
          {image ? (
            <div
              className={cn(
                "absolute inset-[-4%] transition-transform duration-[3000ms] ease-out motion-reduce:transform-none motion-reduce:transition-none",
                settled ? "scale-100" : "scale-110",
              )}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-cover saturate-[.9] contrast-[1.03]"
                style={{ objectPosition: focalPoint }}
              />
            </div>
          ) : (
            <TechnicalGrid invert className="opacity-[0.12]" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />

          {image && imageCaption && (
            <span className="absolute top-4 right-4 bg-primary px-3 py-1.5 text-xs text-primary-foreground">
              {imageCaption}
            </span>
          )}

          <div className="relative flex flex-col gap-4 px-6 pt-16 pb-8 sm:max-w-xl sm:px-12 sm:pb-12">
            <span className="text-xs font-medium tracking-[0.12em] text-primary-foreground/70 uppercase">
              {eyebrow}
            </span>
            <h2 className="font-display text-3xl font-medium text-primary-foreground sm:text-display-2">
              {name}
            </h2>
            <p className="text-sm font-medium tracking-wide text-primary-foreground/70 uppercase">
              {location}
            </p>
            <p className="leading-relaxed text-primary-foreground/85">{description}</p>
            <div>
              <Button asChild size="lg" variant="outline-invert">
                <Link href={ctaHref} className="inline-flex items-center gap-2">
                  {ctaLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
