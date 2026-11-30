import { primeInfinityFacts, primeInfinitySlug, type PublishedProjectSlug } from "../project-catalog";
import type { PageMeta, ProjectCopy } from "../types";

export const projectsMeta: PageMeta = {
  title: "Projets",
  description: "Découvrez les projets d’Ungubani à travers leur architecture, leurs matériaux et leurs choix constructifs.",
};

export const projectsHero = {
  eyebrow: "Projets",
  headline: "Des ouvrages nommés.\nDes choix réfléchis.",
  subheadline: "Les projets d’Ungubani à travers leur architecture et leurs choix constructifs.",
};

export const projectsUpcoming = "D’autres ouvrages seront présentés dès que leur documentation et leurs images seront disponibles.";

export const projectLabels = {
  back: "Tous les projets",
  facts: "Fiche technique",
  render: "Rendu 3D illustratif",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Résidentiel",
    summary: "Un ensemble résidentiel à ossature légère en acier à Terra-Chã, dont Ungubani assure la promotion et la construction.",
    coverAlt: "Vue de rue de Prime Infinity Residences, avec des volumes clairs et des éléments en bois.",
    facts: [
      { label: "Promoteur et constructeur", value: primeInfinityFacts.developer },
      { label: "Conception", value: primeInfinityFacts.designTeam.join(" et ") },
      { label: "Logements", value: `${primeInfinityFacts.unitCount} logements de trois ou quatre chambres (${primeInfinityFacts.typologies.join(" et ")} au Portugal)` },
      { label: "Surfaces brutes de construction", value: primeInfinityFacts.grossArea },
      { label: "Surfaces extérieures privatives", value: primeInfinityFacts.outdoorArea },
      { label: "Système constructif", value: "Ossature légère en acier (LSF)" },
    ],
    sections: [
      {
        title: "Architecture et espaces extérieurs",
        description: "Conçu par Projectangra et Nieta Atelier, l’ensemble associe les logements à des espaces extérieurs privatifs. Ungubani assure la promotion et la construction du projet à Terra-Chã, à Angra do Heroísmo.",
      },
      {
        title: "Structure et confort",
        description: "Le projet repose sur une ossature légère en acier (LSF). Il prévoit une isolation thermique et acoustique, la climatisation, une ventilation mécanique contrôlée (VMC) et une préinstallation pour des panneaux solaires.",
      },
      {
        title: "Bois et aménagements extérieurs",
        description: "Le projet prévoit l’utilisation de bois sélectionnés d’origine locale. Une piscine modulaire et une pergola en bois sont proposées en option.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/prime-infinity-exterior.webp",
        alt: "Rendu d’un patio avec terrasse en bois, piscine modulaire et pergola, vu depuis le séjour.",
        caption: "Rendu d’illustration · Piscine modulaire et pergola en option",
      },
    ],
    relatedLink: { href: "/lsf", label: "Découvrir le système LSF" },
  },
};
