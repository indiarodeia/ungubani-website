import { primeInfinityFacts, primeInfinityPlans, primeInfinitySlug, regatosInfinityMedia as rg, regatosInfinitySlug, type PublishedProjectSlug } from "../project-catalog";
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
  galleryOpen: "Voir toute la galerie",
  galleryCount: "images",
  galleryClose: "Fermer la galerie",
  galleryPrev: "Image précédente",
  galleryNext: "Image suivante",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Résidentiel",
    summary: "Un ensemble résidentiel à ossature légère en acier à Terra-chã, dont Ungubani assure la promotion et la construction.",
    coverAlt: "Vue de rue de Prime Infinity Residences, avec des volumes clairs et des éléments en bois.",
    facts: [
      { label: "Promoteur et constructeur", value: primeInfinityFacts.developer },
      { label: "Commercialisation", value: primeInfinityFacts.sales, detailOnly: true },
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
        description: "Conçu par Projectangra et Nieta Atelier, l’ensemble associe les logements à des espaces extérieurs privatifs. Ungubani assure la promotion et la construction du projet à Terra-chã, à Angra do Heroísmo, ville classée au patrimoine mondial. La commercialisation est assurée par Arlindo Teles Azores Real Estate.",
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
      { src: "/images/projects/prime-infinity-galeria/exterior-entrada.webp", featured: true, wide: true, alt: "Rendu : Entrée d’un des logements, avec garage habillé de bois et volume supérieur blanc.", caption: "Rendu d’illustration · Entrée et garage" },
      { src: "/images/projects/prime-infinity-galeria/exterior-arruamento.webp", featured: true, alt: "Rendu : Maisons le long de la rue, avec des graminées au premier plan.", caption: "Rendu d’illustration · Vue de la rue" },
      { src: "/images/projects/prime-infinity-galeria/exterior-conjunto.webp", featured: true, alt: "Rendu : Ensemble de maisons en bande, vu depuis la rue.", caption: "Rendu d’illustration · L’ensemble depuis la rue" },
      { src: "/images/projects/prime-infinity-galeria/exterior-esquina.webp", alt: "Rendu : Maison d’angle avec dragonnier et graminées.", caption: "Rendu d’illustration · Maison d’angle" },
      { src: "/images/projects/prime-infinity-galeria/exterior-rua.webp", alt: "Rendu : Façades des maisons en fin de journée, éclairage extérieur allumé.", caption: "Rendu d’illustration · Façades en fin de journée" },
      { src: "/images/projects/prime-infinity-galeria/exterior-lateral.webp", alt: "Rendu : Façade latérale d’une maison, avec pelouse et arbres.", caption: "Rendu d’illustration · Façade latérale" },
      { src: "/images/projects/prime-infinity-galeria/exterior-relvado.webp", alt: "Rendu : Maison vue depuis la pelouse latérale.", caption: "Rendu d’illustration · Jardin latéral" },
      { src: "/images/projects/prime-infinity-galeria/exterior-jardim.webp", alt: "Rendu : Maisons avec jardins d’entrée et dragonniers.", caption: "Rendu d’illustration · Jardins d’entrée" },
      { src: "/images/projects/prime-infinity-galeria/exterior-perspetiva.webp", alt: "Rendu : Perspective de l’ensemble de maisons depuis la rue.", caption: "Rendu d’illustration · Perspective de l’ensemble" },
      { src: "/images/projects/prime-infinity-galeria/sala-cozinha.webp", featured: true, wide: true, alt: "Rendu : Séjour et cuisine ouverts sur le jardin.", caption: "Rendu d’illustration · Séjour et cuisine" },
      { src: "/images/projects/prime-infinity-galeria/cozinha.webp", featured: true, alt: "Rendu : Cuisine aux meubles couleur bois et électroménager encastré.", caption: "Rendu d’illustration · Cuisine" },
      { src: "/images/projects/prime-infinity-exterior.webp", featured: true, alt: "Rendu : Patio avec terrasse en bois, piscine modulaire et pergola, vu depuis le séjour.", caption: "Rendu d’illustration · Piscine modulaire et pergola en option" },
      { src: "/images/projects/prime-infinity-galeria/sala-cozinha-2.webp", alt: "Rendu : Séjour avec canapé et table à manger, la cuisine au fond.", caption: "Rendu d’illustration · Séjour avec cuisine au fond" },
      { src: "/images/projects/prime-infinity-galeria/sala.webp", alt: "Rendu : Salon avec canapé, table basse en bois et fenêtre sur le jardin.", caption: "Rendu d’illustration · Salon" },
      { src: "/images/projects/prime-infinity-galeria/sala-jantar.webp", alt: "Rendu : Table en bois avec chaises cannées et suspension.", caption: "Rendu d’illustration · Salle à manger" },
      { src: "/images/projects/prime-infinity-galeria/sala-escada.webp", alt: "Rendu : Séjour avec escalier habillé de bois et cuisine au fond.", caption: "Rendu d’illustration · Séjour et escalier" },
      { src: "/images/projects/prime-infinity-galeria/jantar-cozinha.webp", alt: "Rendu : Coin repas près de la cuisine, avec table en bois.", caption: "Rendu d’illustration · Coin repas" },
      { src: "/images/projects/prime-infinity-galeria/cozinha-jantar.webp", alt: "Rendu : Cuisine avec table et chaises dessinées par Nieta Atelier.", caption: "Rendu d’illustration · Cuisine et repas" },
      { src: "/images/projects/prime-infinity-galeria/roupeiro-escada.webp", alt: "Rendu : Placard aménagé sous l’escalier, avec façades en bois.", caption: "Rendu d’illustration · Placard sous l’escalier" },
      { src: "/images/projects/prime-infinity-galeria/roupeiros-sala.webp", alt: "Rendu : Placards blancs encastrés dans le séjour.", caption: "Rendu d’illustration · Rangements du séjour" },
      { src: "/images/projects/prime-infinity-galeria/quarto.webp", alt: "Rendu : Chambre avec tête de lit en lames de bois et suspensions.", caption: "Rendu d’illustration · Chambre" },
      { src: "/images/projects/prime-infinity-galeria/closet.webp", alt: "Rendu : Dressing avec rangements éclairés et porte vitrée.", caption: "Rendu d’illustration · Dressing" },
      { src: "/images/projects/prime-infinity-galeria/wc.webp", alt: "Rendu : Salle de bains avec douche, baignoire et robinetterie noir mat.", caption: "Rendu d’illustration · Salle de bains" },
      { src: "/images/projects/prime-infinity-galeria/wc-2.webp", alt: "Rendu : Salle de bains vue depuis la douche, avec baignoire encastrée.", caption: "Rendu d’illustration · Salle de bains, vue de la douche" },
      { src: "/images/projects/prime-infinity-galeria/wc-movel.webp", alt: "Rendu : Meuble vasque suspendu en bois, dessiné par Nieta Atelier.", caption: "Rendu d’illustration · Meuble vasque" },
    ],
    galleryNote: "Les images 3D sont des représentations illustratives, à titre purement indicatif. Elles peuvent montrer du mobilier, de la décoration, des aménagements paysagers ou d’autres éléments non compris dans la prestation de base, et ne remplacent pas les documents techniques et contractuels.",
    plans: {
      title: "Plans",
      src: primeInfinityPlans,
      alt: "Plans du rez-de-chaussée et de l’étage du logement type A/D, avec séjour et cuisine, garage, trois chambres et espace extérieur avec piscine.",
      caption: "Logement type A/D · Rez-de-chaussée et étage",
    },
    relatedLink: { href: "/lsf", label: "Découvrir le système LSF" },
  },
  [regatosInfinitySlug]: {
    category: "Résidentiel · Chantier achevé",
    summary: "Une résidence privée en ossature légère en acier, construite par Ungubani. Le chantier est achevé et tous les logements ont été vendus.",
    coverAlt: "Maisons blanches de plain-pied de Regatos Infinity, avec parement en pierre près des fenêtres et petits jardins devant.",
    facts: [
      { label: "Construction", value: "Ungubani" },
      { label: "Type", value: "Résidence privée" },
      { label: "Système constructif", value: "Ossature légère en acier (LSF)" },
      { label: "État", value: "Achevé et entièrement vendu" },
    ],
    sections: [
      {
        title: "Une résidence achevée",
        description: "Regatos Infinity est une résidence privée construite par Ungubani. Le chantier est achevé et tous les logements ont été vendus.",
      },
      {
        title: "De l’ossature à la livraison",
        description: "Les photographies suivent le chantier, de l’ossature en profilés légers d’acier galvanisé jusqu’aux logements terminés, avec leurs jardins d’entrée et leurs finitions extérieures.",
      },
    ],
    video: { ...rg.video, title: "Sur le chantier", alt: "L’ossature en acier de Regatos Infinity, avec le panneau de chantier Ungubani, vue depuis la rue.", caption: "Photographie de chantier · Ossature LSF pendant le chantier" },
    gallery: [
      { src: rg.photos.facade, featured: true, portrait: true, alt: "Maisons de plain-pied achevées, façades blanches, parement en pierre et jardins devant.", caption: "Photographie de chantier · Chantier achevé" },
      { src: rg.photos.garden, featured: true, portrait: true, alt: "Maison achevée avec baie coulissante, parement en pierre et jardin d’entrée.", caption: "Photographie de chantier · Jardin d’entrée" },
      { src: rg.photos.frame, featured: true, wide: true, alt: "Ossature en profilés légers d’acier galvanisé des maisons, avant habillage.", caption: "Photographie de chantier · Ossature LSF" },
      { src: rg.photos.row, featured: true, portrait: true, alt: "Façades des maisons achevées le long de l’allée.", caption: "Photographie de chantier · L’ensemble achevé" },
      { src: rg.photos.entrance, featured: true, portrait: true, alt: "Mur d’entrée avec le logo Regatos Infinity et portail en lames de bois.", caption: "Photographie de chantier · Entrée de la résidence" },
      { src: rg.photos.frame2, featured: true, portrait: true, alt: "Ossature LSF des maisons vue depuis la rue.", caption: "Photographie de chantier · Ossature LSF" },
      { src: rg.photos.path, featured: true, portrait: true, alt: "Allée entre les maisons achevées et le mur de clôture.", caption: "Photographie de chantier · Allée intérieure" },
      { src: rg.photos.interior, portrait: true, alt: "Séjour ouvert avec parquet et cuisine au fond.", caption: "Photographie de chantier · Intérieur achevé" },
      { src: rg.renders[0], alt: "Rendu intérieur de la phase de conception : séjour.", caption: "Rendu de la phase de conception · Séjour" },
      { src: rg.renders[1], alt: "Rendu intérieur de la phase de conception : séjour et cuisine.", caption: "Rendu de la phase de conception · Séjour et cuisine" },
      { src: rg.renders[2], alt: "Rendu intérieur de la phase de conception : cuisine.", caption: "Rendu de la phase de conception · Cuisine" },
      { src: rg.renders[3], alt: "Rendu intérieur de la phase de conception : séjour.", caption: "Rendu de la phase de conception · Séjour" },
      { src: rg.renders[4], alt: "Rendu intérieur de la phase de conception : séjour.", caption: "Rendu de la phase de conception · Séjour" },
      { src: rg.renders[5], alt: "Rendu intérieur de la phase de conception : séjour.", caption: "Rendu de la phase de conception · Séjour" },
      { src: rg.renders[6], alt: "Rendu intérieur de la phase de conception : vue sur le séjour.", caption: "Rendu de la phase de conception · Vue sur le séjour" },
      { src: rg.renders[7], alt: "Rendu intérieur de la phase de conception : cuisine.", caption: "Rendu de la phase de conception · Cuisine" },
    ],
  },
};
