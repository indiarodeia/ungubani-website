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
  scope: "Scope",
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
    scope: [
      { title: "New builds", text: "Houses, residential buildings and commercial spaces, in traditional systems or LSF." },
      { title: "Renovation and refurbishment", text: "Work on existing buildings, adapted to their condition and intended use." },
      { title: "Site coordination", text: "Planning, coordination of trades and follow-up through to handover." },
    ],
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
    scope: [
      { title: "Public facilities", text: "Buildings for collective use, delivered to the design and the client's specifications." },
      { title: "Infrastructure", text: "Infrastructure and external works associated with public projects." },
      { title: "Contract compliance", text: "Planning, site safety and documentation in line with public procurement requirements." },
    ],
    context: {
      title: "Class 4 licence",
      text: "Ungubani holds a Class 4 construction licence (alvará) issued by IMPIC, which sets the value of the public works the company may bid for.",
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
    scope: [
      { title: "Manufacture", text: "Production of aerated concrete panels and blocks." },
      { title: "Installation", text: "External walls and internal partitions." },
      { title: "Combined systems", text: "Integration with LSF or traditional structures, depending on the project." },
    ],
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
    scope: [
      { title: "Roofs", text: "Insulation of roofs and roof spaces." },
      { title: "Walls and floors", text: "Thermal and acoustic insulation of walls, slabs and floors." },
      { title: "Existing buildings", text: "Improved insulation in renovation projects." },
    ],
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
    scope: [
      { title: "Roofs and terraces", text: "Waterproofing of flat roofs, terraces and balconies." },
      { title: "Foundations and walls", text: "Protection of foundations and walls in contact with the ground." },
      { title: "Wet areas", text: "Solutions for bathrooms, kitchens and other areas exposed to water." },
    ],
    context: {
      title: "Rain and humidity",
      text: "With frequent rain and strong winds, waterproofing is decisive for the durability of any building in the Azores.",
    },
  },
];
