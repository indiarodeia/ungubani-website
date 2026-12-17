import { primeInfinityFacts, primeInfinityPlans, primeInfinitySlug, regatosInfinityMedia as rg, regatosInfinitySlug, type PublishedProjectSlug } from "../project-catalog";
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
  galleryOpen: "View full gallery",
  galleryCount: "images",
  galleryClose: "Close gallery",
  galleryPrev: "Previous image",
  galleryNext: "Next image",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Residential",
    summary: "A light steel framing development in Terra-chã by Ungubani, the developer and builder.",
    coverAlt: "Street view of Prime Infinity Residences, with light-coloured volumes and timber elements.",
    facts: [
      { label: "Developer and builder", value: primeInfinityFacts.developer },
      { label: "Sales", value: primeInfinityFacts.sales, detailOnly: true },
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
        description: "Designed by Projectangra and Nieta Atelier, the development pairs the homes with private outdoor areas. Ungubani is the developer and builder of the project in Terra-chã, in the World Heritage city of Angra do Heroísmo. The homes are marketed by Arlindo Teles Azores Real Estate.",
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
      { src: "/images/projects/prime-infinity-galeria/exterior-entrada.webp", featured: true, wide: true, alt: "Render: Entrance to one of the homes, with a timber-clad garage and a white upper volume.", caption: "Illustrative render · Entrance and garage" },
      { src: "/images/projects/prime-infinity-galeria/exterior-arruamento.webp", featured: true, alt: "Render: Homes along the street, with ornamental grasses in front.", caption: "Illustrative render · Street view" },
      { src: "/images/projects/prime-infinity-galeria/exterior-conjunto.webp", featured: true, alt: "Render: Row of homes seen from the street.", caption: "Illustrative render · The development from the street" },
      { src: "/images/projects/prime-infinity-galeria/exterior-esquina.webp", alt: "Render: Corner home with a dragon tree and ornamental grasses.", caption: "Illustrative render · Corner home" },
      { src: "/images/projects/prime-infinity-galeria/exterior-rua.webp", alt: "Render: Façades of the homes at dusk, with outdoor lighting on.", caption: "Illustrative render · Façades at dusk" },
      { src: "/images/projects/prime-infinity-galeria/exterior-lateral.webp", alt: "Render: Side elevation of one home, with lawn and trees.", caption: "Illustrative render · Side elevation" },
      { src: "/images/projects/prime-infinity-galeria/exterior-relvado.webp", alt: "Render: Home seen from the side lawn.", caption: "Illustrative render · Side garden" },
      { src: "/images/projects/prime-infinity-galeria/exterior-jardim.webp", alt: "Render: Homes with front gardens and dragon trees.", caption: "Illustrative render · Front gardens" },
      { src: "/images/projects/prime-infinity-galeria/exterior-perspetiva.webp", alt: "Render: The row of homes seen in perspective from the street.", caption: "Illustrative render · The development in perspective" },
      { src: "/images/projects/prime-infinity-galeria/sala-cozinha.webp", featured: true, wide: true, alt: "Render: Open-plan living room and kitchen, opening onto the garden.", caption: "Illustrative render · Living room and kitchen" },
      { src: "/images/projects/prime-infinity-galeria/cozinha.webp", featured: true, alt: "Render: Kitchen with timber-toned units and built-in appliances.", caption: "Illustrative render · Kitchen" },
      { src: "/images/projects/prime-infinity-exterior.webp", featured: true, alt: "Render: Patio with timber deck, modular pool and pergola, seen from the living room.", caption: "Illustrative render · Modular pool and pergola are optional" },
      { src: "/images/projects/prime-infinity-galeria/sala-cozinha-2.webp", alt: "Render: Living room with sofa and dining table, the kitchen beyond.", caption: "Illustrative render · Living room with kitchen beyond" },
      { src: "/images/projects/prime-infinity-galeria/sala.webp", alt: "Render: Living room with sofa, timber coffee table and a window onto the garden.", caption: "Illustrative render · Living room" },
      { src: "/images/projects/prime-infinity-galeria/sala-jantar.webp", alt: "Render: Timber dining table with cane chairs and a pendant light.", caption: "Illustrative render · Dining area" },
      { src: "/images/projects/prime-infinity-galeria/sala-escada.webp", alt: "Render: Living room with timber-clad stairs and the kitchen beyond.", caption: "Illustrative render · Living room and stairs" },
      { src: "/images/projects/prime-infinity-galeria/jantar-cozinha.webp", alt: "Render: Dining area by the kitchen, with a timber table.", caption: "Illustrative render · Dining by the kitchen" },
      { src: "/images/projects/prime-infinity-galeria/cozinha-jantar.webp", alt: "Render: Kitchen with dining table and chairs designed by Nieta Atelier.", caption: "Illustrative render · Kitchen and dining" },
      { src: "/images/projects/prime-infinity-galeria/roupeiro-escada.webp", alt: "Render: Wardrobe built into the space under the stairs, with timber fronts.", caption: "Illustrative render · Under-stair wardrobe" },
      { src: "/images/projects/prime-infinity-galeria/roupeiros-sala.webp", alt: "Render: Built-in white wardrobes in the living room.", caption: "Illustrative render · Living room storage" },
      { src: "/images/projects/prime-infinity-galeria/quarto.webp", alt: "Render: Bedroom with a slatted timber headboard and pendant lights.", caption: "Illustrative render · Bedroom" },
      { src: "/images/projects/prime-infinity-galeria/closet.webp", alt: "Render: Walk-in wardrobe with lit shelving and a glass door.", caption: "Illustrative render · Walk-in wardrobe" },
      { src: "/images/projects/prime-infinity-galeria/wc.webp", alt: "Render: Bathroom with shower, bathtub and matt black fittings.", caption: "Illustrative render · Bathroom" },
      { src: "/images/projects/prime-infinity-galeria/wc-2.webp", alt: "Render: Bathroom seen from the shower, with a built-in bathtub.", caption: "Illustrative render · Bathroom, shower view" },
      { src: "/images/projects/prime-infinity-galeria/wc-movel.webp", alt: "Render: Wall-hung timber washbasin unit designed by Nieta Atelier.", caption: "Illustrative render · Washbasin unit" },
    ],
    galleryNote: "The 3D images are illustrative and for guidance only. They may show furniture, decoration, landscaping or other items not included in the standard specification, and do not replace the technical and contractual documents.",
    plans: {
      title: "Floor plans",
      src: primeInfinityPlans,
      alt: "Ground and first floor plans of type A/D unit, with living room and kitchen, garage, three bedrooms and an outdoor area with pool.",
      caption: "Type A/D unit · Ground and first floor",
    },
    relatedLink: { href: "/lsf", label: "Explore light steel framing" },
  },
  [regatosInfinitySlug]: {
    category: "Residential · Completed",
    summary: "A private gated development in light steel framing, built by Ungubani. The project is complete and every unit has been sold.",
    coverAlt: "White single-storey homes at Regatos Infinity, with stone cladding by the windows and small front gardens.",
    facts: [
      { label: "Builder", value: "Ungubani" },
      { label: "Type", value: "Private gated development" },
      { label: "Construction system", value: "Light steel framing (LSF)" },
      { label: "Status", value: "Completed and fully sold" },
    ],
    sections: [
      {
        title: "A completed development",
        description: "Regatos Infinity is a private gated development built by Ungubani. The work is complete and every unit has been sold.",
      },
      {
        title: "From frame to handover",
        description: "The photographs follow the build from the light galvanised steel frame to the finished homes, with their front gardens and exterior finishes.",
      },
    ],
    video: { ...rg.video, title: "On site", alt: "The light steel frame of Regatos Infinity, with the Ungubani site sign, seen from the street.", caption: "Site photograph · Light steel frame during construction" },
    gallery: [
      { src: rg.photos.facade, featured: true, portrait: true, alt: "Completed single-storey homes with white façades, stone cladding and front gardens.", caption: "Site photograph · Completed work" },
      { src: rg.photos.garden, featured: true, portrait: true, alt: "Completed home with sliding window, stone cladding and front garden.", caption: "Site photograph · Front garden" },
      { src: rg.photos.frame, featured: true, wide: true, alt: "Light galvanised steel frame of the homes before cladding.", caption: "Site photograph · Light steel frame" },
      { src: rg.photos.row, featured: true, portrait: true, alt: "Façades of the completed homes along the path.", caption: "Site photograph · The completed row" },
      { src: rg.photos.entrance, featured: true, portrait: true, alt: "Entrance wall with the Regatos Infinity logo and a slatted timber gate.", caption: "Site photograph · Entrance" },
      { src: rg.photos.frame2, featured: true, portrait: true, alt: "Light steel frame of the homes seen from the street.", caption: "Site photograph · Light steel frame" },
      { src: rg.photos.path, featured: true, portrait: true, alt: "Path between the completed homes and the boundary wall.", caption: "Site photograph · Internal path" },
      { src: rg.photos.interior, portrait: true, alt: "Open-plan living room with timber flooring and the kitchen beyond.", caption: "Site photograph · Finished interior" },
      { src: rg.renders[0], alt: "Design-stage interior render: living room.", caption: "Design-stage render · Living room" },
      { src: rg.renders[1], alt: "Design-stage interior render: living room and kitchen.", caption: "Design-stage render · Living room and kitchen" },
      { src: rg.renders[2], alt: "Design-stage interior render: kitchen.", caption: "Design-stage render · Kitchen" },
      { src: rg.renders[3], alt: "Design-stage interior render: living room.", caption: "Design-stage render · Living room" },
      { src: rg.renders[4], alt: "Design-stage interior render: living room.", caption: "Design-stage render · Living room" },
      { src: rg.renders[5], alt: "Design-stage interior render: living room.", caption: "Design-stage render · Living room" },
      { src: rg.renders[6], alt: "Design-stage interior render: view into the living room.", caption: "Design-stage render · View into the living room" },
      { src: rg.renders[7], alt: "Design-stage interior render: kitchen.", caption: "Design-stage render · Kitchen" },
    ],
  },
};
