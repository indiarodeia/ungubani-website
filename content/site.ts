import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "Ungubani",
  legalName: "Ungubani, Lda",
  tagline: "Construção Civil e Obras Públicas",
  description:
    "Ungubani é uma empresa de construção civil e obras públicas sediada em Angra do Heroísmo, Ilha Terceira.",
  nav: [
    { label: "Início", href: "/pt" },
    { label: "Empresa", href: "/pt/about" },
    { label: "Serviços", href: "/pt/services" },
    { label: "Tecnologia LSF", href: "/pt/lsf" },
    { label: "Projetos", href: "/pt/projects" },
    { label: "Sustentabilidade", href: "/pt/sustainability" },
    { label: "Contactos", href: "/pt/contact" },
  ],
  primaryCta: { label: "Contactos", href: "/pt/contact" },
  contact: {
    // Email and phone are not yet confirmed by the client — leave undefined
    // so the UI falls back to "a confirmar" copy instead of showing fake data.
    address: "Angra do Heroísmo, Ilha Terceira, Açores",
  },
  social: [],
  licence: "Alvará de construção · Classe 4",
  footer: {
    privacyLabel: "Privacidade",
    privacyHref: "/pt/privacy",
    navLabel: "Navegação",
    contactLabel: "Contactos",
    emailPending: "Email a confirmar",
    phonePending: "Contacto a confirmar",
    rights: "Todos os direitos reservados.",
    tagline: "Construção Civil e Obras Públicas",
  },
};

export const navigationCopy = {
  primary: "Menu principal",
  menu: "Menu",
  open: "Abrir menu",
  close: "Fechar",
  skip: "Saltar para o conteúdo",
};
