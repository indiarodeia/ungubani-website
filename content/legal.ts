import type { PageMeta } from "./types";

/*
 * Draft for review. Items marked "a confirmar" depend on company data
 * (tax number, registered address, contact email, retention period) and
 * on the chosen form delivery service. Have it reviewed before publishing.
 */
export const privacyMeta: PageMeta = {
  title: "Política de privacidade",
  description: "Como a Ungubani trata os dados pessoais enviados através do site.",
};

export const privacy = {
  eyebrow: "Privacidade",
  title: "Política de\nprivacidade.",
  updated: "Última atualização: dezembro de 2026",
  sections: [
    {
      title: "Responsável pelo tratamento",
      paragraphs: [
        "Ungubani, Lda., com sede em Angra do Heroísmo, Ilha Terceira, Açores (morada completa e NIF a confirmar).",
        "Para qualquer questão sobre dados pessoais, o contacto é feito através do email da empresa (a confirmar).",
      ],
    },
    {
      title: "Dados recolhidos",
      paragraphs: [
        "Através do formulário de contacto são recolhidos o nome, o email e, se indicados, o telefone, o tipo de obra, a localização e o conteúdo da mensagem.",
        "O site não utiliza cookies de publicidade nem de análise de comportamento.",
      ],
    },
    {
      title: "Finalidade e fundamento",
      paragraphs: [
        "Os dados servem exclusivamente para responder ao pedido de contacto e, quando aplicável, preparar uma proposta. O tratamento baseia-se nas diligências pré-contratuais pedidas pelo titular e no seu interesse em obter resposta.",
        "Os dados não são utilizados para comunicações de marketing sem consentimento expresso.",
      ],
    },
    {
      title: "Conservação",
      paragraphs: [
        "Os dados são conservados apenas durante o tempo necessário para responder ao pedido e acompanhar uma eventual proposta (prazo máximo a confirmar), sendo depois eliminados.",
      ],
    },
    {
      title: "Partilha de dados",
      paragraphs: [
        "Os dados não são vendidos nem cedidos a terceiros. Podem ser tratados por prestadores que asseguram o alojamento do site e o envio das mensagens, apenas na medida necessária a esse serviço.",
      ],
    },
    {
      title: "Direitos do titular",
      paragraphs: [
        "O titular pode pedir o acesso, a retificação, o apagamento ou a limitação do tratamento dos seus dados, bem como opor-se ao tratamento, através do email da empresa.",
        "Pode ainda apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), em www.cnpd.pt.",
      ],
    },
  ],
};
