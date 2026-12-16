import type { PageMeta } from "../types";
import type { ContactFormCopy } from "@/components/shared/contact-form";

export const contactMeta: PageMeta = {
  title: "Contact",
  description:
    "Contact Ungubani to talk about your next civil construction or public works project in the Azores.",
};

export const contactHero = {
  eyebrow: "Contact",
  headline: "Let’s talk\nabout the project.",
  subheadline:
    "Share the details of your project and we will be in touch as soon as possible.",
};

export const contactMapPendingLabel = "Map coming soon";

export const contactFormCopy: ContactFormCopy = {
  nameLabel: "Name",
  nameError: "Please enter your name.",
  emailLabel: "Email",
  emailRequiredError: "Please enter a contact email.",
  emailInvalidError: "Please enter a valid email address.",
  phoneLabel: "Phone (optional)",
  projectTypeLabel: "Type of project (optional)",
  projectTypePlaceholder: "Select",
  projectTypeOptions: ["New build", "Renovation or refurbishment", "Extension", "Public works", "Insulation or waterproofing", "Other"],
  locationLabel: "Project location (optional)",
  messageLabel: "Message",
  messageError: "Please write a message.",
  submitLabel: "Send message",
  submittingLabel: "Sending…",
  errorMessage: "We couldn't send your message. Please try again.",
  unavailableMessage: "Sending messages through the website is not yet active. Please use the contact details on this page.",
  successTitle: "Message sent.",
  successBody: "Thanks for reaching out. We'll get back to you as soon as possible.",
  privacyNotice: "The details sent are used only to reply to this request.",
  privacyLinkLabel: "Privacy policy",
  privacyHref: "/en/privacy",
};
