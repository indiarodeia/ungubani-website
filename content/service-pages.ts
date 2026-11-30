import type { PageMeta } from "./types";

/*
 * One page per service, for local search. Scope items describe typical
 * applications and should be validated with the client.
 */
export type ServicePage = {
  slug: string;
  meta: PageMeta;
  headline: string;
  intro: string;
  imageAlt: string;
  scope: { title: string; text: string }[];
  context: { title: string; text: string };
};

export const servicesOverviewMeta: PageMeta = {
  title: "Serviços de construção na Terceira, Açores",
  description:
    "Construção civil, obras públicas, LSF engenheirado, betão celular, projeção de espumas e impermeabilizações na ilha Terceira.",
};

export const servicesOverview = {
  eyebrow: "Serviços",
  headline: "Diferentes competências.\nUma visão integrada.",
  intro:
    "Da estrutura ao isolamento e à impermeabilização, a Ungubani reúne as especialidades que uma obra precisa, a partir de Angra do Heroísmo.",
  linkLabel: "Ver serviço",
};

export const servicePageLabels = {
  back: "Todos os serviços",
  scope: "Âmbito",
  imageLabel: "Imagem ilustrativa",
  others: "Outros serviços",
};

export const servicePages: ServicePage[] = [
  {
    slug: "construcao-civil",
    meta: {
      title: "Construção civil em Angra do Heroísmo, Terceira",
      description:
        "Construção de habitações, edifícios e espaços comerciais na ilha Terceira, do planeamento à obra concluída.",
    },
    headline: "Construção civil\ncom rigor de obra.",
    intro:
      "Obras residenciais, comerciais e industriais na ilha Terceira, executadas com planeamento, segurança e controlo de qualidade em todas as fases.",
    imageAlt: "Ilustração de uma moradia contemporânea em construção",
    scope: [
      { title: "Construção nova", text: "Moradias, edifícios de habitação e espaços comerciais, em sistemas tradicionais ou em LSF." },
      { title: "Reabilitação e remodelação", text: "Intervenções em edifícios existentes, adaptadas ao estado da construção e ao uso pretendido." },
      { title: "Coordenação de obra", text: "Planeamento, coordenação das especialidades e acompanhamento até à entrega." },
    ],
    context: {
      title: "Construir na Terceira",
      text: "O clima atlântico, a humidade e a exposição ao vento pedem soluções pensadas para o lugar. Cada obra é preparada com esse contexto desde o primeiro dia.",
    },
  },
  {
    slug: "obras-publicas",
    meta: {
      title: "Obras públicas nos Açores",
      description:
        "Execução de infraestruturas e equipamentos públicos na ilha Terceira, com alvará de construção de classe 4.",
    },
    headline: "Obras públicas\npara a comunidade.",
    intro:
      "Execução de infraestruturas e equipamentos públicos com elevado rigor técnico, de acordo com o projeto e o caderno de encargos de cada obra.",
    imageAlt: "Ilustração de um equipamento público contemporâneo",
    scope: [
      { title: "Equipamentos públicos", text: "Edifícios de uso coletivo, executados de acordo com o projeto e as especificações do dono de obra." },
      { title: "Infraestruturas", text: "Trabalhos de infraestruturas e arranjos exteriores associados a obras públicas." },
      { title: "Cumprimento contratual", text: "Planeamento, segurança em obra e documentação de acordo com as exigências da contratação pública." },
    ],
    context: {
      title: "Alvará de classe 4",
      text: "A Ungubani está habilitada com alvará de construção de classe 4, emitido pelo IMPIC, que define o valor das obras públicas a que a empresa pode concorrer.",
    },
  },
  {
    slug: "betao-celular",
    meta: {
      title: "Betão celular na Terceira, Açores",
      description:
        "Fabrico e aplicação de placas e blocos em betão celular para paredes e divisórias, na ilha Terceira.",
    },
    headline: "Betão celular,\nleve e isolante.",
    intro:
      "Fabrico e aplicação de placas e blocos em betão celular, um material leve e com bom comportamento térmico, usado em paredes exteriores e divisórias.",
    imageAlt: "Ilustração de blocos de betão celular em obra",
    scope: [
      { title: "Fabrico", text: "Produção de placas e blocos em betão celular." },
      { title: "Aplicação em obra", text: "Execução de paredes exteriores e divisórias interiores." },
      { title: "Combinação com outros sistemas", text: "Integração com estruturas em LSF ou tradicionais, de acordo com cada projeto." },
    ],
    context: {
      title: "Porquê betão celular",
      text: "É um material leve, fácil de trabalhar e incombustível, que contribui para o isolamento térmico da envolvente do edifício.",
    },
  },
  {
    slug: "projecao-espumas",
    meta: {
      title: "Isolamento por projeção de espuma nos Açores",
      description:
        "Isolamento térmico e acústico por projeção de espuma em coberturas, paredes e pavimentos, na ilha Terceira.",
    },
    headline: "Isolamento por\nprojeção de espuma.",
    intro:
      "Sistemas de isolamento térmico e acústico aplicados por projeção, que formam uma camada contínua e sem juntas.",
    imageAlt: "Ilustração da aplicação de isolamento por projeção",
    scope: [
      { title: "Coberturas", text: "Isolamento de coberturas e desvãos." },
      { title: "Paredes e pavimentos", text: "Isolamento térmico e acústico de paredes, lajes e pavimentos." },
      { title: "Edifícios existentes", text: "Melhoria do isolamento em obras de reabilitação." },
    ],
    context: {
      title: "Conforto e eficiência",
      text: "Uma envolvente bem isolada reduz as perdas de calor e o risco de condensação, uma preocupação real no clima húmido dos Açores.",
    },
  },
  {
    slug: "impermeabilizacoes",
    meta: {
      title: "Impermeabilizações em Angra do Heroísmo, Terceira",
      description:
        "Aplicação de telas e soluções técnicas de impermeabilização em coberturas, terraços e fundações, na ilha Terceira.",
    },
    headline: "Impermeabilizações\nfeitas para durar.",
    intro:
      "Aplicação de telas e soluções técnicas de impermeabilização que protegem o edifício da água e da humidade.",
    imageAlt: "Ilustração da aplicação de tela de impermeabilização numa cobertura",
    scope: [
      { title: "Coberturas e terraços", text: "Impermeabilização de coberturas planas, terraços e varandas." },
      { title: "Fundações e muros", text: "Proteção de fundações e muros em contacto com o terreno." },
      { title: "Zonas húmidas", text: "Soluções para casas de banho, cozinhas e outras áreas expostas à água." },
    ],
    context: {
      title: "Chuva e humidade",
      text: "Com chuva frequente e ventos fortes, a impermeabilização é decisiva para a durabilidade de qualquer obra nos Açores.",
    },
  },
];
