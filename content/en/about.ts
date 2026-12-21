import type { PageMeta } from "../types";

export const aboutMeta: PageMeta = {
  title: "About Us",
  description: "Meet Ungubani, a construction and public works company based in Angra do Heroísmo on Terceira Island.",
};

export const aboutHero = {
  eyebrow: "About Us",
  headline: "A builder\nfrom Terceira Island.",
  subheadline: "Ungubani is a construction and public works company based in Angra do Heroísmo.",
};

export const aboutPresentation = {
  eyebrow: "Ungubani’s role",
  title: "Building",
  paragraphs: [
    "Ungubani is the builder of Prime Infinity Residences in Terra-chã, a development by Arlindo Teles Azores Real Estate. The scheme was designed by Projectangra and Nieta Atelier.",
    "The project page shows how the homes, private outdoor areas and light steel frame fit into the overall design.",
  ],
  imageAlt: "Render of the Prime Infinity Residences homes in the late afternoon",
  imageCaption: "Illustrative render · Prime Infinity Residences",
  ctaLabel: "Explore Prime Infinity Residences",
};

export const aboutExpertiseIntro = {
  eyebrow: "Specialisms",
  linkLabel: "Explore LSF technology",
  title: "Areas of expertise",
  description: "From buildings and infrastructure to structural, insulation and waterproofing solutions.",
};

export const aboutIntro = {
  eyebrow: "The company",
  statement: "Construction, public works and specialist building solutions, from Angra do Heroísmo.",
  paragraphs: [
    "Ungubani delivers residential, public-facility and infrastructure works on Terceira Island, specialising in engineered LSF, aerated concrete, spray foam and waterproofing.",
    "On projects such as Prime Infinity Residences, the company follows the construction of the scheme through to completion.",
  ],
  credential: {
    label: "Construction licence",
    value: "Class 4",
    note: "Licence (alvará) issued by IMPIC, the Portuguese construction regulator, for private and public works.",
  },
};

export const aboutPeople = {
  headline: ["The quality of a build", "starts with people."] as const,
  eyebrow: "People and safety",
  paragraphs: [
    "Safety training takes place on site, alongside the teams who carry out the work.",
    "Preparation, protective equipment and clear procedures are part of how Ungubani works.",
  ],
  photos: [
    {
      src: "/images/about/formacao-briefing.webp",
      alt: "Workers in hard hats and high-visibility vests gathered on a site beside a stone wall during a safety briefing.",
    },
    {
      src: "/images/about/formacao-formadora.webp",
      alt: "An instructor speaking to workers in hard hats on site, with a fire extinguisher in the foreground.",
    },
  ],
  caption: "On-site safety training",
};

export const aboutCta = {
  eyebrow: "Contact",
  heading: "Let’s talk about the project.",
  description: "From the first idea to the finished build, every stage is followed with technical rigour and local knowledge.",
  buttonLabel: "Get in touch",
  buttonHref: "/en/contact",
  secondaryLabel: "View projects",
  secondaryHref: "/en/projects",
};
