import type { PageMeta } from "./types";
import type { ContactFormCopy } from "@/components/shared/contact-form";

export const contactMeta: PageMeta = {
  title: "Contactos",
  description:
    "Contacte a Ungubani para falar sobre o próximo projeto de construção civil ou obra pública nos Açores.",
};

export const contactHero = {
  eyebrow: "Contactos",
  headline: "Fale connosco",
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
  messageLabel: "Mensagem",
  messageError: "Escreva uma mensagem.",
  submitLabel: "Enviar mensagem",
  submittingLabel: "A enviar…",
  errorMessage: "Não foi possível enviar a mensagem. Tente novamente.",
  successTitle: "Mensagem enviada.",
  successBody: "Obrigado pelo contacto. Vamos responder assim que possível.",
};
