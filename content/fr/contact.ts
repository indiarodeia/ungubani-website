import type { PageMeta } from "../types";
import type { ContactFormCopy } from "@/components/shared/contact-form";

export const contactMeta: PageMeta = {
  title: "Contact",
  description:
    "Contactez Ungubani pour parler de votre prochain projet de construction civile ou de travaux publics aux Açores.",
};

export const contactHero = {
  eyebrow: "Contact",
  headline: "Parlons\nde votre projet.",
  subheadline:
    "Partagez-nous les détails de votre projet et nous vous répondrons dans les meilleurs délais.",
};

export const contactMapPendingLabel = "Carte bientôt disponible";

export const contactFormCopy: ContactFormCopy = {
  nameLabel: "Nom",
  nameError: "Indiquez votre nom.",
  emailLabel: "Email",
  emailRequiredError: "Indiquez un email de contact.",
  emailInvalidError: "Saisissez une adresse email valide.",
  phoneLabel: "Téléphone (facultatif)",
  projectTypeLabel: "Type de projet (facultatif)",
  projectTypePlaceholder: "Sélectionner",
  projectTypeOptions: ["Construction neuve", "Réhabilitation ou rénovation", "Extension", "Travaux publics", "Isolation ou étanchéité", "Autre"],
  locationLabel: "Localisation du chantier (facultatif)",
  messageLabel: "Message",
  messageError: "Écrivez un message.",
  submitLabel: "Envoyer le message",
  submittingLabel: "Envoi…",
  errorMessage: "Impossible d'envoyer le message. Veuillez réessayer.",
  unavailableMessage: "L’envoi de messages via le site n’est pas encore actif. Merci d’utiliser les coordonnées indiquées sur cette page.",
  successTitle: "Message envoyé.",
  successBody: "Merci de nous avoir contactés. Nous vous répondrons dans les meilleurs délais.",
  privacyNotice: "Les données envoyées servent uniquement à répondre à cette demande.",
  privacyLinkLabel: "Politique de confidentialité",
  privacyHref: "/fr/privacy",
};
