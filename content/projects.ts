import { primeInfinityFacts, primeInfinityImages as img, primeInfinitySlug, type PublishedProjectSlug } from "./project-catalog";
import type { PageMeta, ProjectCopy } from "./types";

export const projectsMeta: PageMeta = {
  title: "Projetos",
  description: "Conheça os projetos da Ungubani e as escolhas de arquitetura, materiais e construção de cada obra.",
};

export const projectsHero = {
  eyebrow: "Projetos",
  headline: "Obras com nome.\nEscolhas com rigor.",
  subheadline: "Uma leitura das obras da Ungubani a partir da arquitetura e das escolhas construtivas.",
};

export const projectsUpcoming = "Outras obras serão apresentadas à medida que a respetiva documentação e as imagens estiverem disponíveis.";

export const projectLabels = {
  back: "Todos os projetos",
  facts: "Ficha técnica",
  render: "Render ilustrativo",
  gallery: "Galeria",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Residencial",
    summary: "Empreendimento residencial em LSF na Terra-chã, com promoção e construção a cargo da Ungubani.",
    coverAlt: "Vista de rua do Prime Infinity Residences, com volumes claros e elementos em madeira.",
    facts: [
      { label: "Promoção e construção", value: primeInfinityFacts.developer },
      { label: "Projeto", value: primeInfinityFacts.designTeam.join(" e ") },
      { label: "Localização", value: `Freguesia da Terra-chã, Angra do Heroísmo, a cerca de ${primeInfinityFacts.distanceToSea} do mar`, detailOnly: true },
      { label: "Composição", value: `${primeInfinityFacts.unitCount} frações ${primeInfinityFacts.typologies.join(" e ")}` },
      { label: "Áreas brutas de construção", value: primeInfinityFacts.grossArea },
      { label: "Áreas exteriores privativas", value: primeInfinityFacts.outdoorArea },
      { label: "Sistema construtivo", value: "Light Steel Framing (LSF)" },
    ],
    sections: [
      {
        title: "Arquitetura e espaços exteriores",
        description: "O projeto de Projectangra e Nieta Atelier articula as habitações com áreas exteriores de uso privativo. A Ungubani assume a promoção e a construção do conjunto na Terra-chã, em Angra do Heroísmo, cidade Património Mundial.",
      },
      {
        title: "Estrutura em LSF",
        description: "O sistema Light Steel Framing permite uma construção mais rigorosa e limpa, com menos desperdício em obra e uma utilização mais racional dos recursos. As soluções de isolamento reforçam o desempenho térmico e acústico das habitações.",
      },
      {
        title: "Conforto e equipamento",
        description: "As frações incluem ar condicionado, ventilação mecânica controlada (VMC) e pré-instalação para painéis solares, com isolamentos, pavimentos e revestimentos de gama superior.",
      },
      {
        title: "Madeira e espaço exterior",
        description: "Madeiras de origem endógena e selecionada marcam os revestimentos e os detalhes de arquitetura. O deck exterior está incluído. A piscina modular e a pérgula em madeira são opções, com preço sob consulta.",
      },
    ],
    gallery: [
      { src: img.facade, wide: true, alt: "Render da entrada de uma das moradias, com garagem e revestimento em madeira e volume superior branco.", caption: "Render ilustrativo · Entrada e garagem" },
      { src: img.row, alt: "Render do conjunto de moradias em banda, visto da rua.", caption: "Render ilustrativo · Conjunto visto da rua" },
      { src: img.street, alt: "Render das moradias ao longo da rua, com jardins de gramíneas à frente.", caption: "Render ilustrativo · Arruamento" },
      { src: img.livingKitchen, wide: true, alt: "Render da sala e cozinha em espaço aberto, com acesso ao exterior.", caption: "Render ilustrativo · Sala e cozinha" },
      { src: img.living, alt: "Render da sala de estar com sofá, mesa de centro em madeira e janela para o jardim.", caption: "Render ilustrativo · Sala" },
      { src: img.kitchen, alt: "Render da cozinha com mobiliário em tons de madeira e equipamento encastrado.", caption: "Render ilustrativo · Cozinha" },
      { src: img.patio, wide: true, alt: "Render de um pátio com deck em madeira, piscina modular e pérgula, visto a partir da sala.", caption: "Render ilustrativo · Piscina modular e pérgula opcionais" },
      { src: img.bedroom, alt: "Render de um quarto com cabeceira em ripado de madeira e candeeiros pendentes.", caption: "Render ilustrativo · Quarto" },
      { src: img.bathroom, alt: "Render de uma casa de banho com base de duche, banheira e torneiras em preto mate.", caption: "Render ilustrativo · Casa de banho" },
    ],
    galleryNote: "As imagens 3D são representações ilustrativas, com caráter meramente indicativo. Podem incluir mobiliário, decoração, paisagismo ou outros elementos que não integram o fornecimento base e não dispensam a consulta dos elementos técnicos e contratuais.",
    plans: {
      title: "Plantas",
      src: img.plans,
      alt: "Plantas do piso 0 e do piso 1 da fração tipo A/D, com sala e cozinha, garagem, três quartos e espaço exterior com piscina.",
      caption: "Fração tipo A/D · Piso 0 e piso 1",
    },
    relatedLink: { href: "/lsf", label: "Conhecer o sistema LSF" },
  },
};
