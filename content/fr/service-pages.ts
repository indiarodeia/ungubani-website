import type { PageMeta } from "../types";
import type { ServicePage } from "../service-pages";

export const servicesOverviewMeta: PageMeta = {
  title: "Services de construction à Terceira, Açores",
  description:
    "Construction, travaux publics, LSF ingénierisé, béton cellulaire, mousse projetée et étanchéité sur l’île de Terceira.",
};

export const servicesOverview = {
  eyebrow: "Services",
  headline: "Des compétences différentes.\nUne vision intégrée.",
  intro:
    "De la structure à l’isolation et à l’étanchéité, Ungubani réunit les spécialités dont un chantier a besoin, depuis Angra do Heroísmo.",
  linkLabel: "Voir le service",
};

export const servicePageLabels = {
  back: "Tous les services",
  imageLabel: "Image illustrative",
  others: "Autres services",
};

export const servicePages: ServicePage[] = [
  {
    slug: "construcao-civil",
    meta: {
      title: "Construction à Angra do Heroísmo, Terceira",
      description: "Maisons, bâtiments et espaces commerciaux sur l’île de Terceira, de la planification à la livraison.",
    },
    headline: "Construction,\navec la rigueur du chantier.",
    intro:
      "Ouvrages résidentiels, commerciaux et industriels sur l’île de Terceira, réalisés avec planification, sécurité et contrôle qualité à chaque étape.",
    imageAlt: "Illustration d’une maison contemporaine en construction",
    context: {
      title: "Construire à Terceira",
      text: "Le climat atlantique, l’humidité et l’exposition au vent demandent des solutions pensées pour le lieu. Chaque chantier est préparé dans ce contexte dès le premier jour.",
    },
  },
  {
    slug: "obras-publicas",
    meta: {
      title: "Travaux publics aux Açores",
      description: "Infrastructures et équipements publics sur l’île de Terceira, avec une licence de construction de classe 4.",
    },
    headline: "Travaux publics\npour la communauté.",
    intro:
      "Infrastructures et équipements publics réalisés avec rigueur technique, conformément au projet et au cahier des charges de chaque ouvrage.",
    imageAlt: "Illustration d’un équipement public contemporain",
    context: {
      title: "Licence de classe 4",
      text: "Ungubani détient une licence de construction (alvará) de classe 4 délivrée par l’IMPIC, qui fixe la valeur des marchés publics auxquels l’entreprise peut soumissionner.",
    },
    fieldwork: {
      eyebrow: "Sur le chantier",
      title: "Gaming Hub, São Mateus",
      text: "Le chantier public du Gaming Hub, à São Mateus, photographié lors des essais de sol réalisés par le LREC, laboratoire régional de génie civil des Açores.",
      photos: [
        { src: "/images/obras/gaming-hub-sao-mateus-1.webp", alt: "Camion-benne déchargeant de la terre près de coffrages de fondation en bois, avec des ouvriers en gilet haute visibilité." },
        { src: "/images/obras/gaming-hub-sao-mateus-2.webp", alt: "Coffrages de fondation avec armatures en acier et tuyaux, pendant qu’un camion décharge de la terre au fond." },
      ],
      caption: "Photographies de chantier · Gaming Hub, São Mateus",
    },
  },
  {
    slug: "betao-celular",
    meta: {
      title: "Béton cellulaire à Terceira, Açores",
      description: "Fabrication et pose de panneaux et blocs en béton cellulaire pour murs et cloisons sur l’île de Terceira.",
    },
    headline: "Béton cellulaire,\nléger et isolant.",
    intro:
      "Fabrication et pose de panneaux et blocs en béton cellulaire, un matériau léger aux bonnes performances thermiques, utilisé pour les murs extérieurs et les cloisons.",
    imageAlt: "Illustration de blocs de béton cellulaire sur un chantier",
    context: {
      title: "Pourquoi le béton cellulaire",
      text: "C’est un matériau léger, facile à travailler et incombustible, qui contribue à l’isolation thermique de l’enveloppe du bâtiment.",
    },
  },
  {
    slug: "projecao-espumas",
    meta: {
      title: "Isolation par mousse projetée aux Açores",
      description: "Isolation thermique et acoustique par mousse projetée pour toitures, murs et sols sur l’île de Terceira.",
    },
    headline: "Isolation par\nmousse projetée.",
    intro: "Systèmes d’isolation thermique et acoustique appliqués par projection, formant une couche continue et sans joints.",
    imageAlt: "Illustration d’une isolation appliquée par projection",
    context: {
      title: "Confort et efficacité",
      text: "Une enveloppe bien isolée réduit les pertes de chaleur et le risque de condensation, une vraie préoccupation dans le climat humide des Açores.",
    },
  },
  {
    slug: "impermeabilizacoes",
    meta: {
      title: "Étanchéité à Angra do Heroísmo, Terceira",
      description: "Membranes et solutions techniques d’étanchéité pour toitures, terrasses et fondations sur l’île de Terceira.",
    },
    headline: "Une étanchéité\nfaite pour durer.",
    intro: "Membranes et solutions techniques d’étanchéité qui protègent le bâtiment de l’eau et de l’humidité.",
    imageAlt: "Illustration de la pose d’une membrane d’étanchéité sur une toiture",
    context: {
      title: "Pluie et humidité",
      text: "Avec des pluies fréquentes et des vents forts, l’étanchéité est décisive pour la durabilité de tout ouvrage aux Açores.",
    },
  },
];
