import type { PageMeta } from "../types";

export const sustainabilityMeta: PageMeta = {
  title: "Sustainability | Building responsibly",
  description:
    "Ungubani’s approach to sustainability: materials and resources, building efficiency, construction innovation and respect for the Azorean landscape.",
};

export const sustainabilityHero = {
  eyebrow: "Sustainability",
  headline: ["Building", "responsibly."] as const,
  intro:
    "The responsibility of building starts with the choice of materials, the efficiency of our processes and the way each project relates to its surroundings.",
  image: {
    src: "/images/sustainability/obra-entardecer.webp",
    alt: "Construction site at dusk, with cranes and buildings under construction.",
    caption: "Illustrative image",
  },
};

export const sustainabilityApproach = {
  eyebrow: "A cross-cutting approach",
  statement:
    "For us, sustainability is not a final step. It is a way of thinking about the build from the very first drawing.",
  paragraphs: [
    "The decisions with the greatest impact are made early: in the construction system, the choice of materials and the planning of the works. That is where waste is reduced and a more efficient building takes shape.",
    "Concrete benefits depend on each project. That is why we share working principles and documented examples, not generic promises.",
  ],
};

export const sustainabilityPillarsIntro = {
  eyebrow: "Principles",
  headline: ["Four ways to", "build better."] as const,
};

export const sustainabilityPillars = [
  {
    title: "Construction and innovation",
    description:
      "Systems such as engineered LSF allow detailed planning, mostly dry assembly and a cleaner, better organised site.",
  },
  {
    title: "Materials and resources",
    description:
      "Choosing materials suited to the climate and use, planning quantities and reducing offcuts and waste on site.",
  },
  {
    title: "Building efficiency",
    description:
      "A well-insulated, well-built envelope supports thermal and acoustic comfort and a more sensible use of energy.",
  },
  {
    title: "Architecture and place",
    description:
      "Building in the Azores means understanding the climate, the landscape and local resources, and respecting how each place is lived in.",
  },
] as const;

export const sustainabilityExample = {
  eyebrow: "Documented example",
  title: "Prime Infinity Residences",
  description:
    "In the Terra-Chã development, sustainability takes the form of concrete design and construction decisions.",
  facts: [
    "LSF construction system",
    "Thermal and acoustic insulation",
    "Pre-installation for solar panels",
    "Selected timber of local origin",
  ],
  note: "Information from the technical and sales dossier. Technical and contractual documents take precedence.",
  imageAlt: "Render of the Prime Infinity Residences homes",
  imageCaption: "Illustrative render · Prime Infinity Residences",
  ctaLabel: "View the project",
};

export const sustainabilityCta = {
  heading: "Shall we plan your project from the start?",
  buttonLabel: "Get in touch",
  buttonHref: "/en/contact",
  secondaryLabel: "View projects",
  secondaryHref: "/en/projects",
};
