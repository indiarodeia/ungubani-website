import type { PageMeta } from "./types";

export const homeMeta: PageMeta = {
  title: "Construção Civil e Obras Públicas nos Açores",
  description: "A Ungubani atua na construção civil e nas obras públicas nos Açores. Conhece as nossas especialidades e o projeto Prime Infinity Residences.",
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
  learnMoreLabel: "Conhecer a tecnologia LSF",
};

export const homeExpertiseMarquee = {
  srLabel: "Áreas de especialização",
};

export const homeProjectsIntro = {
  title: "Outros projetos",
  viewAllLabel: "Ver todos os projetos",
};

export const homeFlagshipProject = {
  eyebrow: "Projeto em destaque",
  ctaLabel: "Conhecer o projeto",
};

export const homeCta = {
  heading: "Tens um projeto para discutir?",
  buttonLabel: "Falar connosco",
  buttonHref: "/pt/contact",
};
