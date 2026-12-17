import type { PageMeta } from "../types";

export const homeMeta: PageMeta = {
  title: "Construction et travaux publics aux Açores",
  description: "Ungubani intervient dans la construction et les travaux publics aux Açores. Découvrez nos métiers et le projet Prime Infinity Residences.",
};

export const homeHero = {
  eyebrow: "Construction et travaux publics",
  headline: ["Bâtir avec vision.", "Réaliser avec rigueur."] as const,
  subheadline: "De l’idée à l’ouvrage achevé, nous développons des projets avec qualité, précision technique et connaissance du territoire açorien.",
  ctaLabel: "Découvrir Ungubani",
  ctaHref: "/fr/about",
  secondaryLabel: "Voir les projets",
  secondaryHref: "/fr/projects",
};

export const homeAbout = {
  eyebrow: "01 / À PROPOS D’UNGUBANI",
  headline: ["Construire, c’est plus qu’ériger des structures.", "C’est donner forme à l’avenir."] as const,
  description: "Originaire des Açores, Ungubani conjugue savoir-faire technique, innovation dans la construction et attention aux détails pour développer des projets qui valorisent les personnes et le territoire.",
  photoPlaceholder: "Emplacement réservé à une photo de formation sur chantier",
  photo: {
    src: "/images/about/formacao-em-obra.webp",
    alt: "Formation à la sécurité sur chantier : une formatrice s’adresse à un groupe d’ouvriers en casque et gilet haute visibilité, avec un extincteur et des coffrages sur le terrain.",
    caption: "Formation à la sécurité sur chantier",
  },
  ctaLabel: "Découvrir Ungubani",
  ctaHref: "/fr/about",
};

export const homeServicesIntro = {
  eyebrow: "Services",
  headline: ["Des compétences variées.", "Une vision intégrée."] as const,
  imageLabel: "Image illustrative",
  learnMoreLabel: "En savoir plus",
};

export const homeLsf = {
  eyebrow: "Technologie LSF",
  headline: ["Une nouvelle façon", "de construire."] as const,
  description: "Grâce au LSF ingénierisé, nous conjuguons précision technique, efficacité constructive et liberté architecturale pour répondre aux défis de la construction contemporaine.",
  pillars: [
    { title: "Précision constructive", description: "Des éléments dimensionnés dès la conception, pour un meilleur contrôle dimensionnel sur le chantier." },
    { title: "Efficacité d’exécution", description: "Un montage principalement à sec et une planification en amont, pour un chantier mieux organisé." },
    { title: "Performance thermique et acoustique", description: "Une enveloppe en couches, avec une isolation définie selon les exigences de chaque projet." },
    { title: "Optimisation des matériaux", description: "Des composants planifiés pour réduire les découpes et les déchets sur le chantier." },
  ],
  image: {
    src: "/videos/lsf-ribeirinha-poster.webp",
    video: { src: "/videos/lsf-ribeirinha.mp4", poster: "/videos/lsf-ribeirinha-poster.webp" },
    alt: "Ossature en profilés légers d’acier galvanisé montée sur une dalle, dans un chantier d’agrandissement face à la mer.",
    caption: "Chantier en cours · Agrandissement en LSF à Ribeirinha, novembre 2026",
  },
  ctaLabel: "Découvrir la technologie LSF",
  ctaHref: "/fr/lsf",
};

export const homeSustainability = {
  eyebrow: "Durabilité",
  headline: ["Construire aujourd’hui.", "Penser à demain."] as const,
  description: "La responsabilité de construire commence par le choix des matériaux, l’efficacité des processus et la manière dont chaque projet s’inscrit dans son territoire.",
  pillars: ["Ressources et réduction des déchets", "Efficacité thermique et énergétique", "Territoire et ressources locales", "Innovation constructive"],
  image: {
    src: "/images/sustainability/arquitetura-luz.webp",
    alt: "Bâtiment contemporain blanc aux volumes superposés sur un ciel clair.",
    caption: "Image d’illustration",
  },
  ctaLabel: "Notre engagement pour la durabilité",
  ctaHref: "/fr/sustainability",
};

export const homeExpertiseMarquee = {
  srLabel: "Domaines d’expertise",
};

export const homeProjectsIntro = {
  eyebrow: "Projets",
  title: "Des ouvrages nommés.",
  viewAllLabel: "Voir tous les projets",
};

export const homeFlagshipProject = {
  eyebrow: "À la une",
  ctaLabel: "Découvrir le projet",
  viewAllLabel: "Voir tous les projets",
  image: "/images/projects/prime-infinity-exterior.webp",
  imageAlt: "Rendu d’un patio de Prime Infinity Residences, avec terrasse en bois, piscine modulaire et pergola, vu depuis le séjour.",
  imageCaption: "Rendu d’illustration · Piscine modulaire et pergola en option",
};

export const homeCta = {
  eyebrow: "Contact",
  heading: "Parlons de votre projet.",
  description: "De la première idée au chantier achevé, nous accompagnons chaque étape avec rigueur technique et connaissance du territoire.",
  buttonLabel: "Nous contacter",
  buttonHref: "/fr/contact",
  secondaryLabel: "Voir les projets",
  secondaryHref: "/fr/projects",
};
