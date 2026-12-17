import { primeInfinityFacts, primeInfinityPlans, primeInfinitySlug, regatosInfinityMedia as rg, regatosInfinitySlug, type PublishedProjectSlug } from "./project-catalog";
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
  galleryOpen: "Ver galeria completa",
  galleryCount: "imagens",
  galleryClose: "Fechar galeria",
  galleryPrev: "Imagem anterior",
  galleryNext: "Imagem seguinte",
};

export const projectCopy: Record<PublishedProjectSlug, ProjectCopy> = {
  [primeInfinitySlug]: {
    category: "Residencial",
    summary: "Empreendimento residencial em LSF na Terra-chã, com promoção e construção a cargo da Ungubani.",
    coverAlt: "Vista de rua do Prime Infinity Residences, com volumes claros e elementos em madeira.",
    facts: [
      { label: "Promoção e construção", value: primeInfinityFacts.developer },
      { label: "Comercialização", value: primeInfinityFacts.sales, detailOnly: true },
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
        description: "O projeto de Projectangra e Nieta Atelier articula as habitações com áreas exteriores de uso privativo. A Ungubani assume a promoção e a construção do conjunto na Terra-chã, em Angra do Heroísmo, cidade Património Mundial. A comercialização está a cargo da Arlindo Teles Azores Real Estate.",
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
      { src: "/images/projects/prime-infinity-galeria/exterior-entrada.webp", featured: true, wide: true, alt: "Render: Entrada de uma das moradias, com garagem revestida a madeira e volume superior branco.", caption: "Render ilustrativo · Entrada e garagem" },
      { src: "/images/projects/prime-infinity-galeria/exterior-arruamento.webp", featured: true, alt: "Render: Moradias ao longo da rua, com jardins de gramíneas à frente.", caption: "Render ilustrativo · Arruamento" },
      { src: "/images/projects/prime-infinity-galeria/exterior-conjunto.webp", featured: true, alt: "Render: Conjunto de moradias em banda, visto da rua.", caption: "Render ilustrativo · Conjunto visto da rua" },
      { src: "/images/projects/prime-infinity-galeria/exterior-esquina.webp", alt: "Render: Moradia de gaveto com dragoeiro e jardim de gramíneas.", caption: "Render ilustrativo · Moradia de gaveto" },
      { src: "/images/projects/prime-infinity-galeria/exterior-rua.webp", alt: "Render: Fachadas das moradias ao fim da tarde, com iluminação exterior acesa.", caption: "Render ilustrativo · Fachadas ao fim da tarde" },
      { src: "/images/projects/prime-infinity-galeria/exterior-lateral.webp", alt: "Render: Alçado lateral de uma moradia, com relvado e árvores.", caption: "Render ilustrativo · Alçado lateral" },
      { src: "/images/projects/prime-infinity-galeria/exterior-relvado.webp", alt: "Render: Moradia vista a partir do relvado lateral.", caption: "Render ilustrativo · Jardim lateral" },
      { src: "/images/projects/prime-infinity-galeria/exterior-jardim.webp", alt: "Render: Moradias com jardins de entrada e dragoeiros.", caption: "Render ilustrativo · Jardins de entrada" },
      { src: "/images/projects/prime-infinity-galeria/exterior-perspetiva.webp", alt: "Render: Perspetiva do conjunto de moradias a partir da rua.", caption: "Render ilustrativo · Perspetiva do conjunto" },
      { src: "/images/projects/prime-infinity-galeria/sala-cozinha.webp", featured: true, wide: true, alt: "Render: Sala e cozinha em espaço aberto, com acesso ao exterior.", caption: "Render ilustrativo · Sala e cozinha" },
      { src: "/images/projects/prime-infinity-galeria/cozinha.webp", featured: true, alt: "Render: Cozinha com mobiliário em tons de madeira e equipamento encastrado.", caption: "Render ilustrativo · Cozinha" },
      { src: "/images/projects/prime-infinity-exterior.webp", featured: true, alt: "Render: Pátio com deck em madeira, piscina modular e pérgula, visto a partir da sala.", caption: "Render ilustrativo · Piscina modular e pérgula opcionais" },
      { src: "/images/projects/prime-infinity-galeria/sala-cozinha-2.webp", alt: "Render: Sala com sofá e mesa de jantar, com a cozinha ao fundo.", caption: "Render ilustrativo · Sala com cozinha ao fundo" },
      { src: "/images/projects/prime-infinity-galeria/sala.webp", alt: "Render: Sala de estar com sofá, mesa de centro em madeira e janela para o jardim.", caption: "Render ilustrativo · Sala" },
      { src: "/images/projects/prime-infinity-galeria/sala-jantar.webp", alt: "Render: Mesa de jantar em madeira com cadeiras de palhinha e candeeiro pendente.", caption: "Render ilustrativo · Sala de jantar" },
      { src: "/images/projects/prime-infinity-galeria/sala-escada.webp", alt: "Render: Sala com escada revestida a madeira e cozinha ao fundo.", caption: "Render ilustrativo · Sala e escada" },
      { src: "/images/projects/prime-infinity-galeria/jantar-cozinha.webp", alt: "Render: Zona de refeições junto à cozinha, com mesa em madeira.", caption: "Render ilustrativo · Zona de refeições" },
      { src: "/images/projects/prime-infinity-galeria/cozinha-jantar.webp", alt: "Render: Cozinha com mesa de refeições e cadeiras desenhadas pela Nieta Atelier.", caption: "Render ilustrativo · Cozinha e refeições" },
      { src: "/images/projects/prime-infinity-galeria/roupeiro-escada.webp", alt: "Render: Roupeiro aproveitado no vão da escada, com frentes em madeira.", caption: "Render ilustrativo · Roupeiro sob a escada" },
      { src: "/images/projects/prime-infinity-galeria/roupeiros-sala.webp", alt: "Render: Roupeiros brancos encastrados na sala.", caption: "Render ilustrativo · Roupeiros da sala" },
      { src: "/images/projects/prime-infinity-galeria/quarto.webp", alt: "Render: Quarto com cabeceira em ripado de madeira e candeeiros pendentes.", caption: "Render ilustrativo · Quarto" },
      { src: "/images/projects/prime-infinity-galeria/closet.webp", alt: "Render: Closet com roupeiro iluminado e porta em vidro.", caption: "Render ilustrativo · Closet" },
      { src: "/images/projects/prime-infinity-galeria/wc.webp", alt: "Render: Casa de banho com base de duche, banheira e torneiras em preto mate.", caption: "Render ilustrativo · Casa de banho" },
      { src: "/images/projects/prime-infinity-galeria/wc-2.webp", alt: "Render: Casa de banho vista a partir do duche, com banheira de encastrar.", caption: "Render ilustrativo · Casa de banho, vista do duche" },
      { src: "/images/projects/prime-infinity-galeria/wc-movel.webp", alt: "Render: Móvel de lavatório suspenso em madeira, desenhado pela Nieta Atelier.", caption: "Render ilustrativo · Móvel de lavatório" },
    ],
    galleryNote: "As imagens 3D são representações ilustrativas, com caráter meramente indicativo. Podem incluir mobiliário, decoração, paisagismo ou outros elementos que não integram o fornecimento base e não dispensam a consulta dos elementos técnicos e contratuais.",
    plans: {
      title: "Plantas",
      src: primeInfinityPlans,
      alt: "Plantas do piso 0 e do piso 1 da fração tipo A/D, com sala e cozinha, garagem, três quartos e espaço exterior com piscina.",
      caption: "Fração tipo A/D · Piso 0 e piso 1",
    },
    relatedLink: { href: "/lsf", label: "Conhecer o sistema LSF" },
  },
  [regatosInfinitySlug]: {
    category: "Residencial · Obra concluída",
    summary: "Condomínio privado em LSF, construído pela Ungubani. A obra está concluída e todas as frações foram vendidas.",
    coverAlt: "Moradias térreas brancas do Regatos Infinity, com revestimento em pedra junto às janelas e pequenos jardins à frente.",
    facts: [
      { label: "Construção", value: "Ungubani" },
      { label: "Tipo", value: "Condomínio privado" },
      { label: "Sistema construtivo", value: "Light Steel Framing (LSF)" },
      { label: "Estado", value: "Concluído e totalmente vendido" },
    ],
    sections: [
      {
        title: "Um condomínio concluído",
        description: "O Regatos Infinity é um condomínio privado construído pela Ungubani. A obra está concluída e todas as frações foram vendidas.",
      },
      {
        title: "Da estrutura à entrega",
        description: "As fotografias acompanham a obra desde a estrutura em perfis leves de aço galvanizado até às habitações terminadas, com os jardins de entrada e os acabamentos exteriores.",
      },
    ],
    video: { ...rg.video, title: "Em obra", alt: "Estrutura em LSF do Regatos Infinity, com a placa da Ungubani, vista a partir da rua.", caption: "Fotografia de obra · Estrutura em LSF durante a obra" },
    gallery: [
      { src: rg.photos.facade, featured: true, portrait: true, alt: "Moradias térreas concluídas, com fachadas brancas, revestimento em pedra e jardins à frente.", caption: "Fotografia de obra · Obra concluída" },
      { src: rg.photos.garden, featured: true, portrait: true, alt: "Moradia concluída com janela de correr, revestimento em pedra e jardim de entrada.", caption: "Fotografia de obra · Jardim de entrada" },
      { src: rg.photos.frame, featured: true, wide: true, alt: "Estrutura em perfis leves de aço galvanizado das moradias, antes do revestimento.", caption: "Fotografia de obra · Estrutura em LSF" },
      { src: rg.photos.row, featured: true, portrait: true, alt: "Fachadas das moradias concluídas ao longo do passeio.", caption: "Fotografia de obra · Conjunto concluído" },
      { src: rg.photos.entrance, featured: true, portrait: true, alt: "Muro de entrada do condomínio com o logótipo Regatos Infinity e portão em ripado de madeira.", caption: "Fotografia de obra · Entrada do condomínio" },
      { src: rg.photos.frame2, featured: true, portrait: true, alt: "Estrutura em LSF das moradias vista a partir do arruamento.", caption: "Fotografia de obra · Estrutura em LSF" },
      { src: rg.photos.path, featured: true, portrait: true, alt: "Passeio entre as moradias concluídas e o muro do condomínio.", caption: "Fotografia de obra · Arruamento interior" },
      { src: rg.photos.interior, portrait: true, alt: "Sala em espaço aberto com pavimento em madeira e cozinha ao fundo.", caption: "Fotografia de obra · Interior concluído" },
      { src: rg.renders[0], alt: "Render de interior da fase de projeto: sala.", caption: "Render da fase de projeto · Sala" },
      { src: rg.renders[1], alt: "Render de interior da fase de projeto: sala e cozinha.", caption: "Render da fase de projeto · Sala e cozinha" },
      { src: rg.renders[2], alt: "Render de interior da fase de projeto: cozinha.", caption: "Render da fase de projeto · Cozinha" },
      { src: rg.renders[3], alt: "Render de interior da fase de projeto: sala.", caption: "Render da fase de projeto · Sala" },
      { src: rg.renders[4], alt: "Render de interior da fase de projeto: sala.", caption: "Render da fase de projeto · Sala" },
      { src: rg.renders[5], alt: "Render de interior da fase de projeto: sala.", caption: "Render da fase de projeto · Sala" },
      { src: rg.renders[6], alt: "Render de interior da fase de projeto: vista para a sala.", caption: "Render da fase de projeto · Vista para a sala" },
      { src: rg.renders[7], alt: "Render de interior da fase de projeto: cozinha.", caption: "Render da fase de projeto · Cozinha" },
    ],
  },
};
