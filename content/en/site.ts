import type { SiteConfig } from "../types";

export const siteConfig: SiteConfig = {
  name: "Ungubani",
  legalName: "Ungubani, Lda",
  tagline: "Civil Construction & Public Works",
  description:
    "Ungubani is a construction and public works company based in Angra do Heroísmo, Terceira Island.",
  nav: [
    { label: "Home", href: "/en" },
    { label: "Company", href: "/en/about" },
    { label: "Services", href: "/en/services" },
    { label: "LSF Technology", href: "/en/lsf" },
    { label: "Projects", href: "/en/projects" },
    { label: "Sustainability", href: "/en/sustainability" },
    { label: "Contact", href: "/en/contact" },
  ],
  primaryCta: { label: "Contact", href: "/en/contact" },
  contact: {
    // Email and phone are not yet confirmed by the client — leave undefined
    // so the UI falls back to "to be confirmed" copy instead of fake data.
    address: "Angra do Heroísmo, Terceira Island, Azores",
  },
  social: [],
  licence: "Construction licence (alvará) · Class 4",
  footer: {
    privacyLabel: "Privacy",
    privacyHref: "/en/privacy",
    navLabel: "Navigation",
    contactLabel: "Contact",
    emailPending: "Email to be confirmed",
    phonePending: "Contact to be confirmed",
    rights: "All rights reserved.",
    tagline: "Construction and Public Works",
  },
};

export const navigationCopy = {
  primary: "Main navigation",
  menu: "Menu",
  open: "Open menu",
  close: "Close",
  skip: "Skip to content",
};
