import type { PageMeta } from "../types";
import type { ServicePage } from "../service-pages";

export const servicesOverviewMeta: PageMeta = {
  title: "Construction services on Terceira, Azores",
  description:
    "Building, public works, engineered LSF, aerated concrete, spray foam insulation and waterproofing on Terceira Island.",
};

export const servicesOverview = {
  eyebrow: "Services",
  headline: "Different skills.\nOne integrated vision.",
  intro:
    "From structure to insulation and waterproofing, Ungubani brings together the specialisms a building project needs, from Angra do Heroísmo.",
  linkLabel: "View service",
};

export const servicePageLabels = {
  back: "All services",
  imageLabel: "Illustrative image",
  others: "Other services",
};

export const servicePages: ServicePage[] = [
  {
    slug: "construcao-civil",
    meta: {
      title: "Building contractor in Angra do Heroísmo, Terceira",
      description: "Homes, buildings and commercial spaces on Terceira Island, from planning to completion.",
    },
    headline: "Building work,\ndone with rigour.",
    intro:
      "Residential, commercial and industrial projects on Terceira Island, delivered with planning, safety and quality control at every stage.",
    imageAlt: "Illustration of a contemporary house under construction",
    context: {
      title: "Building on Terceira",
      text: "The Atlantic climate, humidity and wind exposure call for solutions designed for the place. Every project is prepared with that context from day one.",
    },
  },
  {
    slug: "obras-publicas",
    meta: {
      title: "Public works in the Azores",
      description: "Public infrastructure and facilities on Terceira Island, under a Class 4 construction licence.",
    },
    headline: "Public works\nfor the community.",
    intro:
      "Public infrastructure and facilities delivered with technical rigour, in line with each project's design and specifications.",
    imageAlt: "Illustration of a contemporary public building",
    context: {
      title: "Class 4 licence",
      text: "Ungubani holds a Class 4 construction licence (alvará) issued by IMPIC, which sets the value of the public works the company may bid for.",
    },
    fieldwork: {
      eyebrow: "On site",
      title: "Gaming Hub, São Mateus",
      text: "The Gaming Hub public works project in São Mateus, photographed during the ground tests carried out by LREC, the Azores regional civil engineering laboratory.",
      photos: [
        { src: "/images/obras/gaming-hub-sao-mateus-1.webp", alt: "Tipper truck unloading soil next to timber foundation formwork, with workers in high-visibility vests." },
        { src: "/images/obras/gaming-hub-sao-mateus-2.webp", alt: "Foundation formwork with steel reinforcement and pipes, while a truck unloads soil in the background." },
      ],
      caption: "Site photographs · Gaming Hub, São Mateus",
    },
  },
  {
    slug: "betao-celular",
    meta: {
      title: "Aerated concrete on Terceira, Azores",
      description: "Manufacture and installation of aerated concrete panels and blocks for walls and partitions on Terceira Island.",
    },
    headline: "Aerated concrete,\nlight and insulating.",
    intro:
      "Manufacture and installation of aerated concrete panels and blocks, a lightweight material with good thermal performance, used in external walls and partitions.",
    imageAlt: "Illustration of aerated concrete blocks on site",
    context: {
      title: "Why aerated concrete",
      text: "It is light, easy to work and non-combustible, and it contributes to the thermal insulation of the building envelope.",
    },
  },
  {
    slug: "projecao-espumas",
    meta: {
      title: "Spray foam insulation in the Azores",
      description: "Thermal and acoustic spray foam insulation for roofs, walls and floors on Terceira Island.",
    },
    headline: "Spray foam\ninsulation.",
    intro: "Thermal and acoustic insulation systems applied by spraying, forming a continuous layer with no joints.",
    imageAlt: "Illustration of spray-applied insulation",
    context: {
      title: "Comfort and efficiency",
      text: "A well-insulated envelope reduces heat loss and the risk of condensation, a real concern in the humid Azorean climate.",
    },
  },
  {
    slug: "impermeabilizacoes",
    meta: {
      title: "Waterproofing in Angra do Heroísmo, Terceira",
      description: "Waterproofing membranes and technical solutions for roofs, terraces and foundations on Terceira Island.",
    },
    headline: "Waterproofing\nbuilt to last.",
    intro: "Membranes and technical waterproofing solutions that protect the building from water and damp.",
    imageAlt: "Illustration of a waterproofing membrane being applied to a roof",
    context: {
      title: "Rain and humidity",
      text: "With frequent rain and strong winds, waterproofing is decisive for the durability of any building in the Azores.",
    },
  },
];
