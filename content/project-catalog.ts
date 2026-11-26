import type { ProjectRecord } from "./types";

export const primeInfinitySlug = "prime-infinity-residences";

export const publishedProjects = {
  [primeInfinitySlug]: {
    name: "Prime Infinity Residences",
    location: "Terra-Chã, Angra do Heroísmo",
    cover: {
      src: "/images/projects/prime-infinity-residence.jpg",
      heroSrc: "/images/projects/prime-infinity-hero.webp",
      kind: "render",
    },
    featured: true,
  },
} satisfies Record<string, ProjectRecord>;

export type PublishedProjectSlug = keyof typeof publishedProjects;

export const primeInfinityFacts = {
  developer: "Ungubani",
  designTeam: ["Projectangra", "Nieta Atelier"],
  unitCount: 6,
  typologies: ["T3", "T4"],
  grossArea: "209–217 m²",
  outdoorArea: "44–103 m²",
};
