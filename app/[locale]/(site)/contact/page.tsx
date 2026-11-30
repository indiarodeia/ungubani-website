import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";

import { buildMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/locale";
import { getDictionary } from "@/content/dictionaries";
import { Hero } from "@/components/shared/hero";
import { ContactForm } from "@/components/shared/contact-form";

import styles from "./contact.module.css";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  return buildMetadata(getDictionary(locale).contact.contactMeta, "/contact", locale);
}

export default async function ContactPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const {
    contact: { contactHero, contactFormCopy },
    site: { siteConfig },
  } = getDictionary(locale);

  return (
    <>
      <Hero {...contactHero} size="compact" />
      <section className={styles.section}>
        <div className="editorial-shell editorial-grid">
          <div className={styles.form}>
            <ContactForm copy={contactFormCopy} />
          </div>

          <aside className={styles.details} aria-label={siteConfig.footer.contactLabel}>
            <p className="editorial-eyebrow">{siteConfig.legalName}</p>
            <ul className={styles.list}>
              <li>
                <Mail aria-hidden className={styles.icon} />
                {siteConfig.contact.email ? (
                  <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                ) : (
                  <span className={styles.pending}>{siteConfig.footer.emailPending}</span>
                )}
              </li>
              <li>
                <Phone aria-hidden className={styles.icon} />
                {siteConfig.contact.phone ? (
                  <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>{siteConfig.contact.phone}</a>
                ) : (
                  <span className={styles.pending}>{siteConfig.footer.phonePending}</span>
                )}
              </li>
              <li>
                <MapPin aria-hidden className={styles.icon} />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
