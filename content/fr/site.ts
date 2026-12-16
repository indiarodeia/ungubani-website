import type { SiteConfig } from "../types";

export const siteConfig: SiteConfig = {
  name: "Ungubani",
  legalName: "Ungubani, Lda",
  tagline: "Construction Civile et Travaux Publics",
  description:
    "Ungubani est une entreprise de construction et de travaux publics basée à Angra do Heroísmo, sur l’île de Terceira.",
  nav: [
    { label: "Accueil", href: "/fr" },
    { label: "Entreprise", href: "/fr/about" },
    { label: "Services", href: "/fr/services" },
    { label: "Technologie LSF", href: "/fr/lsf" },
    { label: "Projets", href: "/fr/projects" },
    { label: "Durabilité", href: "/fr/sustainability" },
    { label: "Contact", href: "/fr/contact" },
  ],
  primaryCta: { label: "Contact", href: "/fr/contact" },
  contact: {
    // Email and phone are not yet confirmed by the client — leave undefined
    // so the UI falls back to "to be confirmed" copy instead of fake data.
    address: "Angra do Heroísmo, Île de Terceira, Açores",
  },
  social: [],
  licence: "Licence de construction (alvará) · Classe 4",
  footer: {
    privacyLabel: "Confidentialité",
    privacyHref: "/fr/privacy",
    navLabel: "Navigation",
    contactLabel: "Contact",
    emailPending: "Email à confirmer",
    phonePending: "Contact à confirmer",
    rights: "Tous droits réservés.",
    tagline: "Construction et travaux publics",
  },
};

export const navigationCopy = {
  primary: "Navigation principale",
  menu: "Menu",
  open: "Ouvrir le menu",
  close: "Fermer",
  skip: "Aller au contenu",
};
