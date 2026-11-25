import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Hero } from "@/components/shared/hero";
import { SectionTitle } from "@/components/shared/section-title";
import type { Project } from "@/content/types";
import { localeHref, type Locale } from "@/lib/locale";

type ProjectDetailProps = {
  project: Project;
  locale: Locale;
  labels: { back: string; facts: string; render: string };
};

export function ProjectDetail({ project, locale, labels }: ProjectDetailProps) {
  const { cover, coverAlt, location, name, summary, facts, sections, relatedLink } = project;

  return (
    <>
      <Hero eyebrow={location} headline={name} subheadline={summary} size="compact" />

      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <Link
          href={localeHref(locale, "/projects")}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4" />
          {labels.back}
        </Link>

        {cover && (
          <figure className="mt-8">
            <div className="relative aspect-4/3 overflow-hidden bg-muted sm:aspect-[2.14]">
              <Image
                src={cover.src}
                alt={coverAlt ?? name}
                fill
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="object-cover object-[68%_center]"
              />
            </div>
            {cover.kind === "render" && (
              <figcaption className="mt-3 text-sm text-muted-foreground">{labels.render}</figcaption>
            )}
          </figure>
        )}

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <section className="self-start border border-border bg-muted p-6 sm:p-8">
            <h2 className="font-display text-3xl font-medium text-foreground">{labels.facts}</h2>
            <dl className="mt-5 divide-y divide-border">
              {facts.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1 py-3">
                  <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
                  <dd className="text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="flex flex-col gap-10 pb-6">
            {sections.map(({ title, description }) => (
              <section key={title}>
                <SectionTitle title={title} description={description} />
              </section>
            ))}
            {relatedLink && (
              <Link
                href={localeHref(locale, relatedLink.href)}
                className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {relatedLink.label}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
