"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import styles from "./contact-form.module.css";

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  message: string;
};

export type ContactFormResult = { success: boolean; error?: string };

export type ContactFormAction = (data: ContactFormData) => Promise<ContactFormResult>;

/**
 * Where submissions are delivered. The static export has no server, so the
 * destination (a PHP handler on the host or a form service) is set at build
 * time. Without it the form never pretends a message was sent.
 */
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const defaultAction: ContactFormAction = async (data) => {
  if (!endpoint) return { success: false, error: "unavailable" };
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return { success: response.ok };
  } catch {
    return { success: false };
  }
};

export type ContactFormCopy = {
  nameLabel: string;
  nameError: string;
  emailLabel: string;
  emailRequiredError: string;
  emailInvalidError: string;
  phoneLabel: string;
  projectTypeLabel?: string;
  projectTypePlaceholder?: string;
  projectTypeOptions?: string[];
  locationLabel?: string;
  messageLabel: string;
  messageError: string;
  submitLabel: string;
  submittingLabel: string;
  errorMessage: string;
  unavailableMessage?: string;
  successTitle: string;
  successBody: string;
  /** Short data-protection notice shown above the submit button. */
  privacyNotice?: string;
  privacyLinkLabel?: string;
  privacyHref?: string;
};

const defaultCopy: ContactFormCopy = {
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

type Errors = Partial<Record<keyof ContactFormData, string>>;

function validate(data: ContactFormData, copy: ContactFormCopy): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = copy.nameError;
  if (!data.email.trim()) {
    errors.email = copy.emailRequiredError;
  } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.email = copy.emailInvalidError;
  }
  if (!data.message.trim()) errors.message = copy.messageError;
  return errors;
}

type ContactFormProps = {
  action?: ContactFormAction;
  copy?: ContactFormCopy;
};

type Field = {
  key: keyof ContactFormData;
  label: string;
  type?: string;
  autoComplete: string;
  multiline?: boolean;
  options?: string[];
  placeholder?: string;
};

const emptyData: ContactFormData = { name: "", email: "", phone: "", projectType: "", location: "", message: "" };

export function ContactForm({ action = defaultAction, copy = defaultCopy }: ContactFormProps) {
  const [data, setData] = useState<ContactFormData>(emptyData);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "unavailable">("idle");

  const fields: Field[] = [
    { key: "name", label: copy.nameLabel, autoComplete: "name" },
    { key: "email", label: copy.emailLabel, type: "email", autoComplete: "email" },
    { key: "phone", label: copy.phoneLabel, type: "tel", autoComplete: "tel" },
    ...(copy.projectTypeLabel && copy.projectTypeOptions
      ? [{ key: "projectType" as const, label: copy.projectTypeLabel, autoComplete: "off", options: copy.projectTypeOptions, placeholder: copy.projectTypePlaceholder }]
      : []),
    ...(copy.locationLabel ? [{ key: "location" as const, label: copy.locationLabel, autoComplete: "address-level2" }] : []),
    { key: "message", label: copy.messageLabel, autoComplete: "off", multiline: true },
  ];

  function update<K extends keyof ContactFormData>(key: K, value: string) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot) return;
    const nextErrors = validate(data, copy);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("submitting");
    const result = await action(data);
    if (result.success) {
      setStatus("success");
      setData(emptyData);
    } else {
      setStatus(result.error === "unavailable" ? "unavailable" : "error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className={styles.success}>
        <p className={styles.successTitle}>{copy.successTitle}</p>
        <p>{copy.successBody}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={styles.form}>
      {fields.map(({ key, label, type = "text", autoComplete, multiline, options, placeholder }) => {
        const id = `contact-${key}`;
        const error = errors[key];
        const shared = {
          id,
          name: key,
          value: data[key],
          autoComplete,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${id}-error` : undefined,
          className: styles.input,
        };
        return (
          <div key={key} className={styles.field}>
            <label htmlFor={id} className={styles.label}>{label}</label>
            {multiline ? (
              <textarea {...shared} rows={5} onChange={(event) => update(key, event.target.value)} />
            ) : options ? (
              <select {...shared} onChange={(event) => update(key, event.target.value)}>
                <option value="">{placeholder ?? ""}</option>
                {options.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input {...shared} type={type} onChange={(event) => update(key, event.target.value)} />
            )}
            {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
          </div>
        );
      })}

      <div className={styles.honeypot} aria-hidden>
        <label htmlFor="contact-company">Empresa</label>
        <input id="contact-company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      {(status === "error" || status === "unavailable") && (
        <p role="alert" className={styles.alert}>
          {status === "unavailable" && copy.unavailableMessage ? copy.unavailableMessage : copy.errorMessage}
        </p>
      )}

      {copy.privacyNotice && (
        <p className={styles.privacy}>
          {copy.privacyNotice}{" "}
          {copy.privacyHref && copy.privacyLinkLabel && (
            <Link href={copy.privacyHref}>{copy.privacyLinkLabel}</Link>
          )}
        </p>
      )}

      <button type="submit" disabled={status === "submitting"} className={styles.submit}>
        <span>{status === "submitting" ? copy.submittingLabel : copy.submitLabel}</span>
        <ArrowRight aria-hidden className={styles.arrow} />
      </button>
    </form>
  );
}
