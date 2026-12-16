import { primeInfinityFacts, primeInfinityImages as img, primeInfinitySlug, type PublishedProjectSlug } from "../project-catalog";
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
  gallery: "Gallery",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Residential",
    summary: "A light steel framing development in Terra-chã by Ungubani, the developer and builder.",
    coverAlt: "Street view of Prime Infinity Residences, with light-coloured volumes and timber elements.",
    facts: [
      { label: "Developer and builder", value: primeInfinityFacts.developer },
      { label: "Design", value: primeInfinityFacts.designTeam.join(" and ") },
      { label: "Location", value: `Terra-chã parish, Angra do Heroísmo, about ${primeInfinityFacts.distanceToSea} from the sea`, detailOnly: true },
      { label: "Homes", value: `${primeInfinityFacts.unitCount} three- and four-bedroom units (${primeInfinityFacts.typologies.join(" and ")})` },
      { label: "Gross construction areas", value: primeInfinityFacts.grossArea },
      { label: "Private outdoor areas", value: primeInfinityFacts.outdoorArea },
      { label: "Construction system", value: "Light steel framing (LSF)" },
    ],
    sections: [
      {
        title: "Architecture and outdoor spaces",
        description: "Designed by Projectangra and Nieta Atelier, the development pairs the homes with private outdoor areas. Ungubani is the developer and builder of the project in Terra-chã, in the World Heritage city of Angra do Heroísmo.",
      },
      {
        title: "Light steel structure",
        description: "Light steel framing allows a more precise and cleaner build, with less waste on site and a more efficient use of resources. The insulation strengthens the thermal and acoustic performance of the homes.",
      },
      {
        title: "Comfort and equipment",
        description: "The homes include air conditioning, controlled mechanical ventilation and provision for solar panels, with premium insulation, flooring and finishes.",
      },
      {
        title: "Timber and outdoor space",
        description: "Selected timber from local sources is used for cladding and architectural details. The outdoor deck is included. A modular pool and a timber pergola are optional, priced on request.",
      },
    ],
    gallery: [
      { src: img.facade, wide: true, alt: "Render of the entrance to one of the homes, with a timber-clad garage and a white upper volume.", caption: "Illustrative render · Entrance and garage" },
      { src: img.row, alt: "Render of the row of homes seen from the street.", caption: "Illustrative render · The development from the street" },
      { src: img.street, alt: "Render of the homes along the street, with ornamental grasses in front.", caption: "Illustrative render · Street view" },
      { src: img.livingKitchen, wide: true, alt: "Render of the open-plan living room and kitchen, opening onto the garden.", caption: "Illustrative render · Living room and kitchen" },
      { src: img.living, alt: "Render of the living room with a sofa, timber coffee table and a window onto the garden.", caption: "Illustrative render · Living room" },
      { src: img.kitchen, alt: "Render of the kitchen with timber-toned units and built-in appliances.", caption: "Illustrative render · Kitchen" },
      { src: img.patio, wide: true, alt: "Render of a patio with timber deck, modular pool and pergola, seen from the living room.", caption: "Illustrative render · Modular pool and pergola are optional" },
      { src: img.bedroom, alt: "Render of a bedroom with a slatted timber headboard and pendant lights.", caption: "Illustrative render · Bedroom" },
      { src: img.bathroom, alt: "Render of a bathroom with shower, bathtub and matt black fittings.", caption: "Illustrative render · Bathroom" },
    ],
    galleryNote: "The 3D images are illustrative and for guidance only. They may show furniture, decoration, landscaping or other items not included in the standard specification, and do not replace the technical and contractual documents.",
    plans: {
      title: "Floor plans",
      src: img.plans,
      alt: "Ground and first floor plans of type A/D unit, with living room and kitchen, garage, three bedrooms and an outdoor area with pool.",
      caption: "Type A/D unit · Ground and first floor",
    },
    relatedLink: { href: "/lsf", label: "Explore light steel framing" },
  },
};
