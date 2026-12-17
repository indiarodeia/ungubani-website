import type { ProjectRecord } from "./types";

export const primeInfinitySlug = "prime-infinity-residences";
export const regatosInfinitySlug = "regatos-infinity";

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
  [regatosInfinitySlug]: {
    name: "Regatos Infinity",
    location: "",
    cover: {
      src: "/images/projects/regatos-infinity/capa.webp",
      kind: "photo",
    },
    logo: { src: "/images/projects/regatos-infinity/logo.webp", width: 360, height: 240 },
    featured: true,
  },
} satisfies Record<string, ProjectRecord>;

export type PublishedProjectSlug = keyof typeof publishedProjects;

export const primeInfinityFacts = {
  developer: "Ungubani",
  sales: "Arlindo Teles Azores Real Estate",
  designTeam: ["Projectangra", "Nieta Atelier"],
  unitCount: 6,
  typologies: ["T3", "T4"],
  grossArea: "209–217 m²",
  outdoorArea: "44–103 m²",
  distanceToSea: "3 km",
};

export const primeInfinityPlans = "/images/projects/prime-infinity-plantas.webp";

const regatos = "/images/projects/regatos-infinity/";

/** Regatos Infinity: real site photographs first, then the design-stage renders. */
export const regatosInfinityMedia = {
  photos: {
    facade: `${regatos}concluido-fachada.webp`,
    garden: `${regatos}concluido-jardim.webp`,
    row: `${regatos}concluido-conjunto.webp`,
    path: `${regatos}concluido-arruamento.webp`,
    interior: `${regatos}concluido-interior.webp`,
    entrance: `${regatos}entrada.webp`,
    frame: `${regatos}estrutura-lsf.webp`,
    frame2: `${regatos}estrutura-lsf-2.webp`,
  },
  renders: ["projeto-sala-1", "projeto-sala-6", "projeto-cozinha-1", "projeto-sala-2", "projeto-sala-3", "projeto-sala-4", "projeto-sala-5", "projeto-cozinha-2"].map(
    (name) => `${regatos}${name}.webp`,
  ),
  video: { src: "/videos/lsf-regatos-infinity.mp4", poster: "/videos/lsf-regatos-infinity-poster.webp" },
};
