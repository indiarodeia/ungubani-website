import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { Hero } from "@/components/shared/hero";

import styles from "./privacy.module.css";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).legal.privacyMeta, "/privacy", locale);
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const { privacy } = getDictionary(rawLocale).legal;

  return (
    <>
      <Hero eyebrow={privacy.eyebrow} headline={privacy.title} subheadline={privacy.updated} size="compact" />
      <section className={styles.section}>
        <div className="editorial-shell editorial-grid">
          <ol className={styles.list}>
            {privacy.sections.map((section, index) => (
              <li key={section.title} className={styles.item}>
                <span aria-hidden className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                <h2 className={styles.title}>{section.title}</h2>
                <div className={styles.body}>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
