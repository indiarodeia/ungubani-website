import { primeInfinityFacts, primeInfinityImages as img, primeInfinitySlug, type PublishedProjectSlug } from "../project-catalog";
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
  gallery: "Galerie",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Résidentiel",
    summary: "Un ensemble résidentiel à ossature légère en acier à Terra-chã, dont Ungubani assure la promotion et la construction.",
    coverAlt: "Vue de rue de Prime Infinity Residences, avec des volumes clairs et des éléments en bois.",
    facts: [
      { label: "Promoteur et constructeur", value: primeInfinityFacts.developer },
      { label: "Conception", value: primeInfinityFacts.designTeam.join(" et ") },
      { label: "Localisation", value: `Paroisse de Terra-chã, Angra do Heroísmo, à environ ${primeInfinityFacts.distanceToSea} de la mer`, detailOnly: true },
      { label: "Logements", value: `${primeInfinityFacts.unitCount} logements de trois ou quatre chambres (${primeInfinityFacts.typologies.join(" et ")} au Portugal)` },
      { label: "Surfaces brutes de construction", value: primeInfinityFacts.grossArea },
      { label: "Surfaces extérieures privatives", value: primeInfinityFacts.outdoorArea },
      { label: "Système constructif", value: "Ossature légère en acier (LSF)" },
    ],
    sections: [
      {
        title: "Architecture et espaces extérieurs",
        description: "Conçu par Projectangra et Nieta Atelier, l’ensemble associe les logements à des espaces extérieurs privatifs. Ungubani assure la promotion et la construction du projet à Terra-chã, à Angra do Heroísmo, ville classée au patrimoine mondial.",
      },
      {
        title: "Structure en LSF",
        description: "L’ossature légère en acier permet une construction plus précise et plus propre, avec moins de déchets sur le chantier et une utilisation plus rationnelle des ressources. L’isolation renforce la performance thermique et acoustique des logements.",
      },
      {
        title: "Confort et équipements",
        description: "Les logements comprennent la climatisation, une ventilation mécanique contrôlée (VMC) et une préinstallation pour panneaux solaires, avec des isolants, sols et revêtements haut de gamme.",
      },
      {
        title: "Bois et espace extérieur",
        description: "Des bois sélectionnés d’origine locale habillent les revêtements et les détails architecturaux. La terrasse en bois est incluse. Une piscine modulaire et une pergola en bois sont proposées en option, avec prix sur demande.",
      },
    ],
    gallery: [
      { src: img.facade, wide: true, alt: "Rendu de l’entrée d’un des logements, avec garage habillé de bois et volume supérieur blanc.", caption: "Rendu d’illustration · Entrée et garage" },
      { src: img.row, alt: "Rendu de l’ensemble de maisons en bande, vu depuis la rue.", caption: "Rendu d’illustration · L’ensemble depuis la rue" },
      { src: img.street, alt: "Rendu des maisons le long de la rue, avec des graminées au premier plan.", caption: "Rendu d’illustration · Vue de la rue" },
      { src: img.livingKitchen, wide: true, alt: "Rendu du séjour et de la cuisine ouverts sur le jardin.", caption: "Rendu d’illustration · Séjour et cuisine" },
      { src: img.living, alt: "Rendu du salon avec canapé, table basse en bois et fenêtre sur le jardin.", caption: "Rendu d’illustration · Salon" },
      { src: img.kitchen, alt: "Rendu de la cuisine aux meubles couleur bois et électroménager encastré.", caption: "Rendu d’illustration · Cuisine" },
      { src: img.patio, wide: true, alt: "Rendu d’un patio avec terrasse en bois, piscine modulaire et pergola, vu depuis le séjour.", caption: "Rendu d’illustration · Piscine modulaire et pergola en option" },
      { src: img.bedroom, alt: "Rendu d’une chambre avec tête de lit en lames de bois et suspensions.", caption: "Rendu d’illustration · Chambre" },
      { src: img.bathroom, alt: "Rendu d’une salle de bains avec douche, baignoire et robinetterie noir mat.", caption: "Rendu d’illustration · Salle de bains" },
    ],
    galleryNote: "Les images 3D sont des représentations illustratives, à titre purement indicatif. Elles peuvent montrer du mobilier, de la décoration, des aménagements paysagers ou d’autres éléments non compris dans la prestation de base, et ne remplacent pas les documents techniques et contractuels.",
    plans: {
      title: "Plans",
      src: img.plans,
      alt: "Plans du rez-de-chaussée et de l’étage du logement type A/D, avec séjour et cuisine, garage, trois chambres et espace extérieur avec piscine.",
      caption: "Logement type A/D · Rez-de-chaussée et étage",
    },
    relatedLink: { href: "/lsf", label: "Découvrir le système LSF" },
  },
};
