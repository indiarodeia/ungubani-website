import type { PageMeta } from "../types";

export const sustainabilityMeta: PageMeta = {
  title: "Durabilité | Construire de manière responsable",
  description:
    "L’approche d’Ungubani en matière de durabilité : matériaux et ressources, efficacité des bâtiments, innovation constructive et respect du territoire açorien.",
};

export const sustainabilityHero = {
  eyebrow: "Durabilité",
  headline: ["Construire de manière", "responsable."] as const,
  intro:
    "La responsabilité de construire commence par le choix des matériaux, l’efficacité des processus et la manière dont chaque projet s’inscrit dans son territoire.",
  image: {
    src: "/images/sustainability/obra-entardecer.webp",
    alt: "Chantier au crépuscule, avec des grues et des bâtiments en construction.",
    caption: "Image d’illustration",
  },
};

export const sustainabilityApproach = {
  eyebrow: "Une approche transversale",
  statement:
    "Pour nous, la durabilité n’est pas une étape finale. C’est une manière de penser le chantier dès le premier dessin.",
  paragraphs: [
    "Les décisions les plus déterminantes se prennent tôt : dans le système constructif, le choix des matériaux et la planification de l’exécution. C’est là que l’on réduit les déchets et que l’on prépare un bâtiment plus efficace.",
    "Les bénéfices concrets dépendent de chaque projet. C’est pourquoi nous présentons des principes de travail et des exemples documentés, et non des promesses génériques.",
  ],
};

export const sustainabilityPillarsIntro = {
  eyebrow: "Principes",
  headline: ["Quatre façons de", "mieux construire."] as const,
};

export const sustainabilityPillars = [
  {
    title: "Construction et innovation",
    description:
      "Des systèmes comme le LSF ingénierisé permettent une planification détaillée, un montage principalement à sec et un chantier plus propre et mieux organisé.",
  },
  {
    title: "Matériaux et ressources",
    description:
      "Choisir des matériaux adaptés au climat et à l’usage, planifier les quantités et réduire les chutes et les déchets sur le chantier.",
  },
  {
    title: "Efficacité des bâtiments",
    description:
      "Une enveloppe bien isolée et bien exécutée contribue au confort thermique et acoustique et à une utilisation plus raisonnée de l’énergie.",
  },
  {
    title: "Architecture et territoire",
    description:
      "Construire aux Açores exige de connaître le climat, le paysage et les ressources locales, et de respecter la manière dont chaque lieu est habité.",
  },
] as const;

export const sustainabilityExample = {
  eyebrow: "Exemple documenté",
  title: "Prime Infinity Residences",
  description:
    "Dans l’ensemble résidentiel de Terra-Chã, la durabilité se traduit par des décisions concrètes de conception et d’exécution.",
  facts: [
    "Système constructif en LSF",
    "Isolation thermique et acoustique",
    "Pré-installation pour panneaux solaires",
    "Bois d’origine locale sélectionné",
  ],
  note: "Informations issues du dossier technico-commercial. Les documents techniques et contractuels prévalent.",
  imageAlt: "Rendu des maisons Prime Infinity Residences",
  imageCaption: "Rendu d’illustration · Prime Infinity Residences",
  ctaLabel: "Découvrir le projet",
};

export const sustainabilityCta = {
  heading: "Et si nous pensions votre projet dès le départ ?",
  buttonLabel: "Nous contacter",
  buttonHref: "/fr/contact",
  secondaryLabel: "Voir les projets",
  secondaryHref: "/fr/projects",
};
