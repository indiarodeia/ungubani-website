import type { PageMeta } from "./types";

export const homeMeta: PageMeta = {
  title: "Construção Civil e Obras Públicas nos Açores",
  description: "A Ungubani atua na construção civil e nas obras públicas nos Açores. Conheça as nossas especialidades e o projeto Prime Infinity Residences.",
};

export const homeHero = {
  eyebrow: "Construção civil e obras públicas",
  headline: ["Construímos com visão.", "Executamos com rigor."] as const,
  subheadline: "Da ideia à obra concluída, desenvolvemos projetos com qualidade, precisão técnica e conhecimento do território açoriano.",
  ctaLabel: "Conhecer a Ungubani",
  ctaHref: "/pt/about",
  secondaryLabel: "Ver projetos",
  secondaryHref: "/pt/projects",
};

export const homeAbout = {
  eyebrow: "01 / SOBRE A UNGUBANI",
  headline: ["Construir é mais do que erguer estruturas.", "É dar forma ao futuro."] as const,
  description: "Com origem nos Açores, a Ungubani alia conhecimento técnico, inovação construtiva e atenção ao detalhe para desenvolver projetos que valorizam as pessoas e o território.",
  photoPlaceholder: "Espaço reservado para fotografia de formação em obra",
  photo: {
    src: "/images/about/formacao-em-obra.webp",
    alt: "Formação de segurança em obra: uma formadora fala com um grupo de trabalhadores de capacete e colete refletor, com um extintor e cofragens no terreno.",
    caption: "Formação de segurança em obra",
  },
  ctaLabel: "Conhecer a Ungubani",
  ctaHref: "/pt/about",
};

export const homeServicesIntro = {
  eyebrow: "Serviços",
  headline: ["Diferentes competências.", "Uma visão integrada."] as const,
  imageLabel: "Imagem ilustrativa",
  learnMoreLabel: "Saber mais",
};

export const homeLsf = {
  eyebrow: "Tecnologia LSF",
  headline: ["Uma nova forma", "de construir."] as const,
  description: "Através do LSF engenheirado, aliamos precisão técnica, eficiência construtiva e liberdade arquitetónica para responder aos desafios da construção contemporânea.",
  pillars: [
    { title: "Precisão construtiva", description: "Elementos dimensionados em projeto, com maior controlo dimensional durante a execução." },
    { title: "Eficiência na execução", description: "Montagem predominantemente a seco e planeamento prévio, para uma obra mais organizada." },
    { title: "Desempenho térmico e acústico", description: "Uma envolvente em camadas, com isolamento definido de acordo com as exigências de cada projeto." },
    { title: "Otimização de materiais", description: "Componentes planeados para reduzir cortes e desperdício no estaleiro." },
  ],
  image: {
    src: "/videos/lsf-ribeirinha-poster.webp",
    video: { src: "/videos/lsf-ribeirinha.mp4", poster: "/videos/lsf-ribeirinha-poster.webp" },
    alt: "Estrutura em perfis leves de aço galvanizado montada sobre uma laje, numa obra de ampliação com vista para o mar.",
    caption: "Obra em curso · Ampliação em LSF na Ribeirinha, novembro de 2026",
  },
  ctaLabel: "Conhecer a tecnologia LSF",
  ctaHref: "/pt/lsf",
};

export const homeSustainability = {
  eyebrow: "Sustentabilidade",
  headline: ["Construir hoje.", "Pensar no amanhã."] as const,
  description: "A responsabilidade de construir começa na escolha dos materiais, na eficiência dos processos e na forma como cada projeto se relaciona com o território.",
  pillars: ["Recursos e redução de desperdícios", "Eficiência térmica e energética", "Território e recursos locais", "Inovação construtiva"],
  image: {
    src: "/images/sustainability/arquitetura-luz.webp",
    alt: "Edifício contemporâneo branco com volumes sobrepostos contra um céu claro.",
    caption: "Imagem ilustrativa",
  },
  ctaLabel: "O nosso compromisso com a sustentabilidade",
  ctaHref: "/pt/sustainability",
};

export const homeExpertiseMarquee = {
  srLabel: "Áreas de especialização",
};

export const homeProjectsIntro = {
  eyebrow: "Portefólio",
  title: "Os nossos projetos",
  viewAllLabel: "Ver todos os projetos",
};

export const homeFlagshipProject = {
  eyebrow: "Em destaque",
  ctaLabel: "Conhecer o projeto",
  viewAllLabel: "Ver todos os projetos",
  image: "/images/projects/prime-infinity-exterior.webp",
  imageAlt: "Render de um pátio do Prime Infinity Residences, com deck em madeira, piscina modular e pérgula, visto a partir da sala.",
  imageCaption: "Render ilustrativo · Piscina modular e pérgula opcionais",
};

export const homeCta = {
  eyebrow: "Contactos",
  heading: "Vamos falar sobre o seu projeto.",
  description: "Da primeira ideia à obra concluída, acompanhamos cada etapa com rigor técnico e conhecimento do território.",
  buttonLabel: "Falar connosco",
  buttonHref: "/pt/contact",
  secondaryLabel: "Ver projetos",
  secondaryHref: "/pt/projects",
};
