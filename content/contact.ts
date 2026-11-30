import type { PageMeta } from "./types";
import type { ContactFormCopy } from "@/components/shared/contact-form";

export const contactMeta: PageMeta = {
  title: "Contactos",
  description:
    "Contacte a Ungubani para falar sobre o próximo projeto de construção civil ou obra pública nos Açores.",
};

export const contactHero = {
  eyebrow: "Contactos",
  headline: "Vamos falar\nsobre o projeto.",
  subheadline:
    "Partilhe connosco os detalhes do projeto. Entraremos em contacto com a maior brevidade possível.",
};

export const contactMapPendingLabel = "Mapa em breve";

export const contactFormCopy: ContactFormCopy = {
  nameLabel: "Nome",
  nameError: "Indique o nome.",
  emailLabel: "Email",
  emailRequiredError: "Indique um email de contacto.",
  emailInvalidError: "Introduza um email válido.",
  phoneLabel: "Telefone (opcional)",
  projectTypeLabel: "Tipo de obra (opcional)",
  projectTypePlaceholder: "Selecionar",
  projectTypeOptions: ["Construção nova", "Reabilitação ou remodelação", "Ampliação", "Obra pública", "Isolamento ou impermeabilização", "Outro"],
  locationLabel: "Localização da obra (opcional)",
  messageLabel: "Mensagem",
  messageError: "Escreva uma mensagem.",
  submitLabel: "Enviar mensagem",
  submittingLabel: "A enviar…",
  errorMessage: "Não foi possível enviar a mensagem. Tente novamente.",
  unavailableMessage: "O envio de mensagens pelo site ainda não está ativo. Por favor, utilize os contactos indicados nesta página.",
  successTitle: "Mensagem enviada.",
  successBody: "Obrigado pelo contacto. Vamos responder assim que possível.",
  privacyNotice: "Os dados enviados servem apenas para responder a este pedido.",
  privacyLinkLabel: "Política de privacidade",
  privacyHref: "/pt/privacy",
};
