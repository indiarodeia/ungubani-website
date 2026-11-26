import type { PageMeta } from "../types";

export const homeMeta: PageMeta = {
  title: "Construction and Public Works in the Azores",
  description: "Ungubani carries out construction and public works in the Azores. Explore our services and the Prime Infinity Residences project.",
};

export const homeHero = {
  eyebrow: "Construction and public works",
  headline: ["We build with vision.", "We deliver with rigour."] as const,
  subheadline: "From the first idea to the finished build, we develop projects with technical precision, attention to quality and knowledge of the Azores.",
  ctaLabel: "About Ungubani",
  ctaHref: "/en/about",
  secondaryLabel: "View projects",
  secondaryHref: "/en/projects",
};

export const homeAbout = {
  eyebrow: "01 / ABOUT UNGUBANI",
  headline: ["Building is more than putting up structures.", "It is shaping the future."] as const,
  description: "Rooted in the Azores, Ungubani brings together technical expertise, innovation in construction and attention to detail to develop projects that value people and place.",
  photoPlaceholder: "Reserved for a photograph of on-site training",
  photo: {
    src: "/images/about/formacao-em-obra.webp",
    alt: "On-site safety training: an instructor speaks to a group of workers in hard hats and high-visibility vests, with a fire extinguisher and formwork on the ground.",
    caption: "On-site safety training",
  },
  ctaLabel: "About Ungubani",
  ctaHref: "/en/about",
};

export const homeServicesIntro = {
  eyebrow: "Services",
  headline: ["Different skills.", "One integrated vision."] as const,
  imageLabel: "Illustrative image",
  learnMoreLabel: "Explore LSF technology",
};

export const homeExpertiseMarquee = {
  srLabel: "Areas of expertise",
};

export const homeProjectsIntro = {
  title: "Other projects",
  viewAllLabel: "View all projects",
};

export const homeFlagshipProject = {
  eyebrow: "Featured project",
  ctaLabel: "Explore the project",
};

export const homeCta = {
  heading: "Have a project to discuss?",
  buttonLabel: "Get in touch",
  buttonHref: "/en/contact",
};
