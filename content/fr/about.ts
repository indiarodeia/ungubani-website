import type { PageMeta } from "../types";

export const aboutMeta: PageMeta = {
  title: "Qui sommes-nous ?",
  description: "Découvrez Ungubani, entreprise de construction et de travaux publics basée à Angra do Heroísmo, sur l’île de Terceira.",
};

export const aboutHero = {
  eyebrow: "Qui sommes-nous ?",
  headline: "Construire\ndepuis l’île de Terceira.",
  subheadline: "Depuis Angra do Heroísmo, Ungubani intervient dans la construction et les travaux publics.",
};

export const aboutPresentation = {
  eyebrow: "Le rôle d’Ungubani",
  title: "Construction",
  paragraphs: [
    "À Terra-chã, Ungubani assure la construction de Prime Infinity Residences, une promotion d’Arlindo Teles Azores Real Estate. Le projet est signé Projectangra et Nieta Atelier.",
    "La fiche du projet présente les logements, les espaces extérieurs privatifs et l’ossature légère en acier qui composent l’ensemble.",
  ],
  imageAlt: "Rendu des maisons Prime Infinity Residences en fin de journée",
  imageCaption: "Rendu d’illustration · Prime Infinity Residences",
  ctaLabel: "Découvrir Prime Infinity Residences",
};

export const aboutExpertiseIntro = {
  eyebrow: "Spécialités",
  linkLabel: "Découvrir la technologie LSF",
  title: "Domaines d’expertise",
  description: "De la construction de bâtiments et d’infrastructures aux solutions de structure, d’isolation et d’étanchéité.",
};

export const aboutIntro = {
  eyebrow: "L’entreprise",
  statement: "Construction, travaux publics et solutions constructives spécialisées, depuis Angra do Heroísmo.",
  paragraphs: [
    "Ungubani réalise des ouvrages résidentiels, d’équipements et d’infrastructures sur l’île de Terceira, avec une spécialisation en LSF ingénierisé, béton cellulaire, mousse projetée et étanchéité.",
    "Sur des projets comme Prime Infinity Residences, l’entreprise suit la construction de l’ensemble jusqu’à la livraison.",
  ],
  credential: {
    label: "Licence de construction",
    value: "Classe 4",
    note: "Habilitation (alvará) délivrée par l’IMPIC, l’autorité portugaise de la construction, pour les ouvrages privés et publics.",
  },
};

export const aboutPeople = {
  headline: ["La qualité d’un chantier", "commence par les personnes."] as const,
  eyebrow: "Équipes et sécurité",
  paragraphs: [
    "La formation à la sécurité a lieu sur le chantier, auprès des équipes qui exécutent les travaux.",
    "Préparation, équipements de protection et procédures claires font partie de la manière de travailler d’Ungubani.",
  ],
  photos: [
    {
      src: "/images/about/formacao-briefing.webp",
      alt: "Ouvriers en casque et gilet haute visibilité réunis sur un chantier, près d’un mur en pierre, lors d’une formation sécurité.",
    },
    {
      src: "/images/about/formacao-formadora.webp",
      alt: "Une formatrice s’adresse à des ouvriers casqués sur le chantier, avec un extincteur au premier plan.",
    },
  ],
  caption: "Formation à la sécurité sur chantier",
};

export const aboutCta = {
  eyebrow: "Contact",
  heading: "Parlons de votre projet.",
  description: "De la première idée au chantier achevé, chaque étape est suivie avec rigueur technique et connaissance du territoire.",
  buttonLabel: "Nous contacter",
  buttonHref: "/fr/contact",
  secondaryLabel: "Voir les projets",
  secondaryHref: "/fr/projects",
};
