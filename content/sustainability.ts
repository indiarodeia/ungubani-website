import type { PageMeta } from "./types";

export const sustainabilityMeta: PageMeta = {
  title: "Sustentabilidade | Construir com responsabilidade",
  description:
    "A abordagem da Ungubani à sustentabilidade: materiais e recursos, eficiência dos edifícios, inovação construtiva e relação com o território açoriano.",
};

export const sustainabilityHero = {
  eyebrow: "Sustentabilidade",
  headline: ["Construir com", "responsabilidade."] as const,
  intro:
    "A responsabilidade de construir começa na escolha dos materiais, na eficiência dos processos e na forma como cada projeto se relaciona com o território.",
  image: {
    src: "/images/sustainability/obra-entardecer.webp",
    alt: "Estaleiro de obra ao entardecer, com gruas e edifícios em construção.",
    caption: "Imagem ilustrativa",
  },
};

export const sustainabilityApproach = {
  eyebrow: "Uma abordagem transversal",
  statement:
    "Para nós, a sustentabilidade não é uma etapa final. É uma forma de pensar a obra desde o primeiro desenho.",
  paragraphs: [
    "As decisões com maior impacto tomam-se cedo: no sistema construtivo, na escolha dos materiais e no planeamento da execução. É aí que se reduz o desperdício e se prepara um edifício mais eficiente.",
    "Os benefícios concretos dependem de cada projeto. Por isso, apresentamos princípios de trabalho e exemplos documentados, e não promessas genéricas.",
  ],
};

export const sustainabilityPillarsIntro = {
  eyebrow: "Princípios",
  headline: ["Quatro formas de", "construir melhor."] as const,
};

export const sustainabilityPillars = [
  {
    title: "Construção e inovação",
    description:
      "Sistemas como o LSF engenheirado permitem planear em detalhe, montar predominantemente a seco e manter a obra mais limpa e organizada.",
  },
  {
    title: "Materiais e recursos",
    description:
      "Escolher materiais adequados ao clima e ao uso, planear quantidades e reduzir cortes e sobras no estaleiro.",
  },
  {
    title: "Eficiência dos edifícios",
    description:
      "Uma envolvente bem isolada e bem executada contribui para o conforto térmico e acústico e para um uso de energia mais racional.",
  },
  {
    title: "Arquitetura e território",
    description:
      "Construir nos Açores exige conhecer o clima, a paisagem e os recursos locais, e respeitar a forma como cada lugar é habitado.",
  },
] as const;

export const sustainabilityExample = {
  eyebrow: "Exemplo documentado",
  title: "Prime Infinity Residences",
  description:
    "No empreendimento da Terra-Chã, a sustentabilidade traduz-se em decisões concretas de projeto e de execução.",
  facts: [
    "Sistema construtivo em LSF",
    "Isolamento térmico e acústico",
    "Pré-instalação para painéis solares",
    "Madeira de origem endógena e selecionada",
  ],
  note: "Informação do dossier técnico-comercial. Os documentos técnicos e contratuais prevalecem.",
  imageAlt: "Render do conjunto de moradias Prime Infinity Residences",
  imageCaption: "Render ilustrativo · Prime Infinity Residences",
  ctaLabel: "Conhecer o projeto",
};

export const sustainabilityCta = {
  heading: "Vamos pensar o seu projeto desde o início?",
  buttonLabel: "Falar connosco",
  buttonHref: "/pt/contact",
  secondaryLabel: "Ver projetos",
  secondaryHref: "/pt/projects",
};
