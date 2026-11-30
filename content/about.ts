import type { PageMeta } from "./types";

export const aboutMeta: PageMeta = {
  title: "Quem Somos",
  description: "Conheça a Ungubani, empresa de construção civil e obras públicas sediada em Angra do Heroísmo, na ilha Terceira.",
};

export const aboutHero = {
  eyebrow: "Quem Somos",
  headline: "Uma construtora\nda ilha Terceira.",
  subheadline: "A Ungubani atua na construção civil e nas obras públicas a partir de Angra do Heroísmo.",
};

export const aboutPresentation = {
  eyebrow: "O papel da Ungubani",
  title: "Construção e promoção",
  paragraphs: [
    "No Prime Infinity Residences, na Terra-Chã, a Ungubani assume a promoção e a construção do empreendimento. O projeto é de Projectangra e Nieta Atelier.",
    "A ficha do empreendimento mostra como as habitações, os espaços exteriores privativos e a estrutura em LSF fazem parte do mesmo projeto.",
  ],
  imageAlt: "Render do conjunto de moradias Prime Infinity Residences ao fim da tarde",
  imageCaption: "Render ilustrativo · Prime Infinity Residences",
  ctaLabel: "Conhecer Prime Infinity Residences",
};

export const aboutExpertiseIntro = {
  eyebrow: "Especialidades",
  linkLabel: "Conhecer a tecnologia LSF",
  title: "Áreas de especialização",
  description: "Da execução de edifícios e infraestruturas às soluções de estrutura, isolamento e impermeabilização.",
};

export const aboutIntro = {
  eyebrow: "A empresa",
  statement: "Construção civil, obras públicas e soluções construtivas especializadas, a partir de Angra do Heroísmo.",
  paragraphs: [
    "A Ungubani executa obras residenciais, de equipamentos e de infraestruturas na ilha Terceira, com especialização em LSF engenheirado, betão celular, projeção de espumas e impermeabilizações.",
    "Em projetos como o Prime Infinity Residences, a empresa assume também a promoção, acompanhando o empreendimento do projeto à obra concluída.",
  ],
  credential: {
    label: "Alvará de construção",
    value: "Classe 4",
    note: "Habilitação emitida pelo IMPIC para a execução de obras particulares e públicas.",
  },
};

export const aboutPeople = {
  headline: ["A qualidade de uma obra", "começa nas pessoas."] as const,
  eyebrow: "Pessoas e segurança",
  paragraphs: [
    "A formação em segurança é feita no próprio estaleiro, junto das equipas que executam a obra.",
    "Preparação, equipamento de proteção e procedimentos claros fazem parte da forma de trabalhar da Ungubani.",
  ],
  photos: [
    {
      src: "/images/about/formacao-briefing.webp",
      alt: "Trabalhadores de capacete e colete refletor reunidos num estaleiro, junto a um muro de pedra, durante uma formação de segurança.",
    },
    {
      src: "/images/about/formacao-formadora.webp",
      alt: "Formadora a falar com trabalhadores de capacete num estaleiro, com um extintor em primeiro plano.",
    },
  ],
  caption: "Formação de segurança em obra",
};

export const aboutCta = {
  eyebrow: "Contactos",
  heading: "Vamos falar sobre o projeto.",
  description: "Da primeira ideia à obra concluída, cada etapa é acompanhada com rigor técnico e conhecimento do território.",
  buttonLabel: "Falar connosco",
  buttonHref: "/pt/contact",
  secondaryLabel: "Ver projetos",
  secondaryHref: "/pt/projects",
};
