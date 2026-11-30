import { primeInfinityFacts, primeInfinitySlug, type PublishedProjectSlug } from "./project-catalog";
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
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Residencial",
    summary: "Empreendimento residencial em LSF na Terra-Chã, com promoção e construção a cargo da Ungubani.",
    coverAlt: "Vista de rua do Prime Infinity Residences, com volumes claros e elementos em madeira.",
    facts: [
      { label: "Promoção e construção", value: primeInfinityFacts.developer },
      { label: "Projeto", value: primeInfinityFacts.designTeam.join(" e ") },
      { label: "Composição", value: `${primeInfinityFacts.unitCount} frações ${primeInfinityFacts.typologies.join(" e ")}` },
      { label: "Áreas brutas de construção", value: primeInfinityFacts.grossArea },
      { label: "Áreas exteriores privativas", value: primeInfinityFacts.outdoorArea },
      { label: "Sistema construtivo", value: "Light Steel Framing (LSF)" },
    ],
    sections: [
      {
        title: "Arquitetura e espaços exteriores",
        description: "O projeto de Projectangra e Nieta Atelier articula as habitações com áreas exteriores de uso privativo. A Ungubani assume a promoção e a construção do conjunto na Terra-Chã, em Angra do Heroísmo.",
      },
      {
        title: "Estrutura e conforto",
        description: "O projeto adota o sistema LSF, com perfis leves de aço. Prevê isolamento térmico e acústico, ar condicionado e ventilação mecânica controlada (VMC), bem como pré-instalação para painéis solares.",
      },
      {
        title: "Madeira e opções para o exterior",
        description: "O projeto prevê a utilização de madeiras de origem endógena e selecionada. A piscina modular e a pérgula em madeira são opções.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/prime-infinity-exterior.webp",
        alt: "Render de um pátio com deck em madeira, piscina modular e pérgula, visto a partir da sala.",
        caption: "Render ilustrativo · Piscina modular e pérgula opcionais",
      },
    ],
    relatedLink: { href: "/lsf", label: "Conhecer o sistema LSF" },
  },
};
