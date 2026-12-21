import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  /** Dropdown entries shown under this item in the main navigation. */
  children?: NavItem[];
};

export type SiteConfig = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  nav: NavItem[];
  primaryCta: NavItem;
  contact: {
    /** Undefined until the client confirms a final email address. */
    email?: string;
    /** Undefined until the client confirms a final phone number. */
    phone?: string;
    address: string;
  };
  social: NavItem[];
  /** Construction licence shown in the footer. Add the number once confirmed. */
  licence: string;
  footer: {
    privacyLabel: string;
    privacyHref: string;
    navLabel: string;
    contactLabel: string;
    emailPending: string;
    phonePending: string;
    rights: string;
    tagline: string;
  };
};

export type PageMeta = {
  title: string;
  description: string;
  image?: { url: string; alt: string } | null;
};

export type Service = {
  id: "construcao-civil" | "obras-publicas" | "lsf" | "betao-celular" | "projecao-espumas" | "impermeabilizacoes";
  icon: LucideIcon;
  title: string;
  description: string;
  /** Link to a dedicated page for this service, when one exists. */
  href?: string;
};

export type LsfAdvantage = {
  title: string;
  description: string;
};

export type LsfSystemLayer = {
  label: string;
};

export type LsfProcessStage = {
  title: string;
};

export type LsfSustainabilityConcept = {
  title: string;
  description: string;
};

export type LsfFaqItem = {
  question: string;
  answer: string;
};

export type ProjectCopy = {
  category: string;
  summary: string;
  coverAlt?: string;
  /** detailOnly facts appear on the project page but not in the homepage highlight. */
  facts: { label: string; value: string; detailOnly?: boolean }[];
  sections: { title: string; description: string }[];
  relatedLink?: NavItem;
  /** Every image opens in the full gallery; featured ones are also shown on the page. */
  gallery?: { src: string; alt: string; caption?: string; wide?: boolean; portrait?: boolean; featured?: boolean }[];
  /** Short silent loop of real site footage. */
  video?: { src: string; poster: string; alt: string; caption: string; title: string };
  /** Short legal note shown under the gallery when the images are renders. */
  galleryNote?: string;
  plans?: { title: string; src: string; alt: string; caption?: string };
};

export type ProjectRecord = {
  name: string;
  location: string;
  cover?: { src: string; kind: "render" | "photo"; heroSrc?: string };
  /** Product brand of the development, shown in the project header. */
  logo?: { src: string; width: number; height: number };
  featured?: boolean;
};

export type Project = ProjectRecord & ProjectCopy & { slug: string };
