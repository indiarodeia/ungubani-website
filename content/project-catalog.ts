import type { ProjectRecord } from "./types";

export const primeInfinitySlug = "prime-infinity-residences";

export const publishedProjects = {
  [primeInfinitySlug]: {
    name: "Prime Infinity Residences",
    location: "Terra-chã, Angra do Heroísmo",
    cover: {
      src: "/images/projects/prime-infinity-residence.jpg",
      heroSrc: "/images/projects/prime-infinity-hero.webp",
      kind: "render",
    },
    logo: { src: "/images/projects/prime-infinity-logo.png", width: 480, height: 240 },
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
  distanceToSea: "3 km",
};

/** Gallery images, in display order. Copy (alt and captions) lives in each locale. */
export const primeInfinityImages = {
  facade: "/images/projects/prime-infinity-fachada.webp",
  row: "/images/projects/prime-infinity-conjunto.webp",
  street: "/images/projects/prime-infinity-rua.webp",
  livingKitchen: "/images/projects/prime-infinity-sala-cozinha.webp",
  living: "/images/projects/prime-infinity-sala.webp",
  kitchen: "/images/projects/prime-infinity-cozinha.webp",
  patio: "/images/projects/prime-infinity-exterior.webp",
  bedroom: "/images/projects/prime-infinity-quarto.webp",
  bathroom: "/images/projects/prime-infinity-wc.webp",
  plans: "/images/projects/prime-infinity-plantas.webp",
};
