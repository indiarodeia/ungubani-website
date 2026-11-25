import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PresentationProps = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
};

export function Presentation({ eyebrow, title, paragraphs, ctaLabel, ctaHref }: PresentationProps) {
  return (
    <section className="bg-muted px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-5">
          <span className="text-xs font-medium tracking-[0.12em] text-accent uppercase">
            {eyebrow}
          </span>
          <h2 className="text-heading-1 font-display font-medium text-foreground">
            {title}
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
          <Link
            href={ctaHref}
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {ctaLabel}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
