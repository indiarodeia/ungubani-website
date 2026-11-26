"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Tabs } from "radix-ui";

import type { Service } from "@/content/types";

import styles from "./services-index.module.css";

type ServicePreview = Pick<Service, "id" | "title" | "description" | "href">;

type ServicesIndexProps = {
  eyebrow: string;
  headline: readonly [string, string];
  imageLabel: string;
  learnMoreLabel: string;
  services: ServicePreview[];
};

export function ServicesIndex({
  eyebrow,
  headline,
  imageLabel,
  learnMoreLabel,
  services,
}: ServicesIndexProps) {
  const [active, setActive] = useState<string>(services[0]?.id ?? "");

  return (
    <section id="servicos" className={styles.section} aria-labelledby="home-services-title">
      <div className="editorial-shell">
        <header className={styles.heading}>
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2 id="home-services-title" className="editorial-heading">
            <span>{headline[0]}</span>{" "}
            <em>{headline[1]}</em>
          </h2>
        </header>

        <Tabs.Root
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          className="editorial-grid"
        >
          <Tabs.List aria-label={eyebrow} className={styles.list}>
            {services.map((service, index) => (
              <Tabs.Trigger
                key={service.id}
                value={service.id}
                className={styles.tab}
                onPointerMove={({ pointerType }) => {
                  if (pointerType === "mouse" && active !== service.id) setActive(service.id);
                }}
              >
                <span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span>{service.title}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className={styles.visual}>
            {services.map((service) => (
              <Tabs.Content
                key={service.id}
                value={service.id}
                forceMount
                inert={active !== service.id}
                aria-hidden={active !== service.id ? true : undefined}
                className={styles.panel}
              >
                <figure>
                  <div className={styles.imageFrame}>
                    <Image
                      src={`/images/services/${service.id}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1792px) 805px, (min-width: 1024px) 46vw, 92vw"
                      className={styles.image}
                    />
                  </div>
                  <figcaption className={styles.caption}>{imageLabel}</figcaption>
                </figure>
                <p className={styles.description}>{service.description}</p>
                {service.href && (
                  <Link href={service.href} className="editorial-text-link">{learnMoreLabel}</Link>
                )}
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
