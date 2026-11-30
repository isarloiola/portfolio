import {
  CONTACT_SUBJECT_LABELS,
  type ContactFormValues,
} from "@/lib/contact-schema";

export function formatContactBrief(data: ContactFormValues): string {
  const subjectLabel = CONTACT_SUBJECT_LABELS[data.subject];
  const org = data.organization?.trim();
  const lines = [
    `Olá Isar! Meu nome é ${data.name}${org ? ` (${org})` : ""}.`,
    `Assunto: ${subjectLabel}`,
    `Meu e-mail para retorno: ${data.email}`,
    "",
    data.message.trim(),
  ];

  return lines.join("\n");
}

export function buildWhatsAppHref(
  phoneNumber: string,
  data: ContactFormValues,
): string {
  const cleanPhone = phoneNumber.replace(/\D+/g, "");
  const text = encodeURIComponent(formatContactBrief(data));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function buildMailtoHref(
  recipientEmail: string,
  data: ContactFormValues,
): string {
  const subjectLabel = CONTACT_SUBJECT_LABELS[data.subject];
  const subject = encodeURIComponent(`${subjectLabel} — ${data.name}`);
  const body = encodeURIComponent(formatContactBrief(data));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
