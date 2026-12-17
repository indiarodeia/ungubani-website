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
  learnMoreLabel: "Learn more",
};

export const homeLsf = {
  eyebrow: "LSF technology",
  headline: ["A new way", "to build."] as const,
  description: "Through engineered LSF, we combine technical precision, construction efficiency and architectural freedom to meet the challenges of contemporary building.",
  pillars: [
    { title: "Construction precision", description: "Elements sized at design stage, for tighter dimensional control on site." },
    { title: "Efficient execution", description: "Mostly dry assembly and advance planning, for a more organised site." },
    { title: "Thermal and acoustic performance", description: "A layered building envelope, with insulation specified to suit each project." },
    { title: "Optimised materials", description: "Pre-planned components that reduce cutting and waste on site." },
  ],
  image: {
    src: "/videos/lsf-ribeirinha-poster.webp",
    video: { src: "/videos/lsf-ribeirinha.mp4", poster: "/videos/lsf-ribeirinha-poster.webp" },
    alt: "Light galvanised steel frame being assembled on a concrete slab, in an extension project overlooking the sea.",
    caption: "Work in progress · LSF extension in Ribeirinha, November 2026",
  },
  ctaLabel: "Explore LSF technology",
  ctaHref: "/en/lsf",
};

export const homeSustainability = {
  eyebrow: "Sustainability",
  headline: ["Building today.", "Thinking of tomorrow."] as const,
  description: "The responsibility of building starts with the choice of materials, the efficiency of our processes and the way each project relates to its surroundings.",
  pillars: ["Resources and waste reduction", "Thermal and energy efficiency", "Place and local resources", "Construction innovation"],
  image: {
    src: "/images/sustainability/arquitetura-luz.webp",
    alt: "White contemporary building with stacked volumes against a clear sky.",
    caption: "Illustrative image",
  },
  ctaLabel: "Our commitment to sustainability",
  ctaHref: "/en/sustainability",
};

export const homeExpertiseMarquee = {
  srLabel: "Areas of expertise",
};

export const homeProjectsIntro = {
  eyebrow: "Portfolio",
  title: "Our projects",
  viewAllLabel: "View all projects",
};

export const homeFlagshipProject = {
  eyebrow: "Featured",
  ctaLabel: "Explore the project",
  viewAllLabel: "View all projects",
  image: "/images/projects/prime-infinity-exterior.webp",
  imageAlt: "Render of a Prime Infinity Residences patio, with timber deck, modular pool and pergola, seen from the living room.",
  imageCaption: "Illustrative render · Modular pool and pergola are optional",
};

export const homeCta = {
  eyebrow: "Contact",
  heading: "Let’s talk about your project.",
  description: "From the first idea to the finished build, we follow every stage with technical rigour and local knowledge.",
  buttonLabel: "Get in touch",
  buttonHref: "/en/contact",
  secondaryLabel: "View projects",
  secondaryHref: "/en/projects",
};
