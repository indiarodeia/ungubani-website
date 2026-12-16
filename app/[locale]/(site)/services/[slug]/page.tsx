import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, localeHref } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { servicePages as ptPages } from "@/content/service-pages";
import { Cta } from "@/components/shared/cta";
import { SplitTitle } from "@/components/sections/lsf/v2/split-title";

import styles from "../services.module.css";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ptPages.map(({ slug }) => ({ slug }));
}

async function load(params: PageProps["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const page = dictionary.servicePages.servicePages.find((entry) => entry.slug === slug);
  if (!page) notFound();
  return { locale, page, dictionary };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, page } = await load(params);
  return buildMetadata(
    { ...page.meta, image: { url: `/images/services/${page.slug}.webp`, alt: page.imageAlt } },
    `/services/${page.slug}`,
    locale,
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, page, dictionary } = await load(params);
  const { servicePageLabels } = dictionary.servicePages;
  const { services } = dictionary.services;
  const current = services.find((service) => service.id === page.slug);
  const others = services.filter((service) => service.id !== page.slug);

  return (
    <>
      <article className={styles.detail}>
        <div className="editorial-shell editorial-grid">
          <Link href={localeHref(locale, "/services")} className={styles.back}>
            <ArrowLeft aria-hidden className="size-4" />
            {servicePageLabels.back}
          </Link>
          <header className={styles.detailHead}>
            <p className="editorial-eyebrow">{current?.title}</p>
            <h1 className={`editorial-heading ${styles.detailTitle}`}>
              <SplitTitle text={page.headline} />
            </h1>
          </header>
          <p className={styles.detailIntro} data-animate="up">{page.intro}</p>

          <figure className={styles.detailFigure}>
            <div className={styles.detailFrame} data-parallax>
              <Image src={`/images/services/${page.slug}.webp`} alt={page.imageAlt} fill priority sizes="(min-width: 1024px) 80vw, 92vw" className={styles.image} />
            </div>
            <figcaption className={styles.note}>{servicePageLabels.imageLabel}</figcaption>
          </figure>


          <aside className={styles.context} data-animate="up">
            <h2 className={styles.contextTitle}>{page.context.title}</h2>
            <p>{page.context.text}</p>
          </aside>

          {page.fieldwork && (
            <section className={styles.fieldwork} aria-labelledby="service-fieldwork">
              <div className={styles.fieldworkHead}>
                <p className="editorial-eyebrow">{page.fieldwork.eyebrow}</p>
                <h2 id="service-fieldwork" className={`editorial-heading ${styles.fieldworkTitle}`}>{page.fieldwork.title}</h2>
                <p className={styles.fieldworkText}>{page.fieldwork.text}</p>
              </div>
              <figure className={styles.fieldworkFigure}>
                <div className={styles.fieldworkPhotos}>
                  {page.fieldwork.photos.map((photo) => (
                    <div key={photo.src} className={styles.fieldworkFrame}>
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, 46vw" className={styles.image} />
                    </div>
                  ))}
                </div>
                <figcaption className={styles.note}>{page.fieldwork.caption}</figcaption>
              </figure>
            </section>
          )}

          <nav className={styles.others} aria-label={servicePageLabels.others}>
            <p className="editorial-eyebrow">{servicePageLabels.others}</p>
            <ul>
              {others.map((service) => (
                <li key={service.id}>
                  <Link href={service.href ?? "#"}>
                    {service.title}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
      <Cta {...dictionary.home.homeCta} />
    </>
  );
}
