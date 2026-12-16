import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { Hero } from "@/components/shared/hero";
import { Cta } from "@/components/shared/cta";

import styles from "./services.module.css";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).servicePages.servicesOverviewMeta, "/services", locale);
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const {
    services: { services },
    servicePages: { servicesOverview, servicePageLabels },
    home: { homeCta },
  } = getDictionary(rawLocale);

  return (
    <>
      <Hero eyebrow={servicesOverview.eyebrow} headline={servicesOverview.headline} subheadline={servicesOverview.intro} size="compact" />
      <section className={styles.section}>
        <div className="editorial-shell">
          <ol className={styles.grid} data-animate="stagger">
            {services.map((service, index) => (
              <li key={service.id}>
                <Link href={service.href ?? "#"} className={styles.card}>
                  <div className={styles.frame}>
                    <Image
                      src={`/images/services/${service.id}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      className={styles.image}
                    />
                  </div>
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                  <h2 className={styles.cardTitle}>{service.title}</h2>
                  <p className={styles.cardText}>{service.description}</p>
                  <span className={styles.cardLink}>{servicesOverview.linkLabel}</span>
                </Link>
              </li>
            ))}
          </ol>
          <p className={styles.note}>{servicePageLabels.imageLabel}</p>
        </div>
      </section>
      <Cta {...homeCta} />
    </>
  );
}
