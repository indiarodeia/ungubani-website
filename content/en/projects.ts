import { primeInfinityFacts, primeInfinitySlug, type PublishedProjectSlug } from "../project-catalog";
import type { PageMeta, ProjectCopy } from "../types";

export const projectsMeta: PageMeta = {
  title: "Projects",
  description: "Explore Ungubani’s projects through the architecture, materials and construction choices behind each one.",
};

export const projectsHero = {
  eyebrow: "Projects",
  headline: "Named works.\nConsidered choices.",
  subheadline: "A closer look at Ungubani’s work through its architecture and construction choices.",
};

export const projectsUpcoming = "Further works will be presented as their documentation and images become available.";

export const projectLabels = {
  back: "All projects",
  facts: "Project details",
  render: "Illustrative rendering",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Residential",
    summary: "A light steel framing development in Terra-Chã by Ungubani, the developer and builder.",
    coverAlt: "Street view of Prime Infinity Residences, with light-coloured volumes and timber elements.",
    facts: [
      { label: "Developer and builder", value: primeInfinityFacts.developer },
      { label: "Design", value: primeInfinityFacts.designTeam.join(" and ") },
      { label: "Homes", value: `${primeInfinityFacts.unitCount} three- and four-bedroom units (${primeInfinityFacts.typologies.join(" and ")})` },
      { label: "Gross construction areas", value: primeInfinityFacts.grossArea },
      { label: "Private outdoor areas", value: primeInfinityFacts.outdoorArea },
      { label: "Construction system", value: "Light steel framing (LSF)" },
    ],
    sections: [
      {
        title: "Architecture and outdoor spaces",
        description: "Designed by Projectangra and Nieta Atelier, the development pairs the homes with private outdoor areas. Ungubani is the developer and builder of the project in Terra-Chã, Angra do Heroísmo.",
      },
      {
        title: "Structure and comfort",
        description: "The design uses light steel framing (LSF). It includes thermal and acoustic insulation, air conditioning, controlled mechanical ventilation and provision for future solar panel installation.",
      },
      {
        title: "Timber and outdoor options",
        description: "The design specifies selected timber from local sources. A modular pool and a timber pergola are optional.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/prime-infinity-exterior.webp",
        alt: "Render of a patio with timber deck, modular pool and pergola, seen from the living room.",
        caption: "Illustrative render · Modular pool and pergola are optional",
      },
    ],
    relatedLink: { href: "/lsf", label: "Explore light steel framing" },
  },
};
