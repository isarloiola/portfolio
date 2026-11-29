import {
  CONTACT_SUBJECT_LABELS,
  type ContactFormValues,
} from "@/lib/contact-schema";

export function formatContactBrief(data: ContactFormValues): string {
  const subjectLabel = CONTACT_SUBJECT_LABELS[data.subject];
  const lines = [
    "=== BRIEFING DE CONTATO — ISAR LOIOLA ===",
    `Assunto: ${subjectLabel}`,
    `Nome: ${data.name}`,
    `E-mail de retorno: ${data.email}`,
    `Empresa / Contexto: ${data.organization?.trim() || "Não informado"}`,
    "",
    "Mensagem:",
    data.message.trim(),
    "",
    `Gerado em: ${new Date().toISOString()}`,
  ];

  return lines.join("\n");
}

export function buildMailtoHref(
  recipientEmail: string,
  data: ContactFormValues,
): string {
  const subjectLabel = CONTACT_SUBJECT_LABELS[data.subject];
  const subject = encodeURIComponent(`[Portfólio] ${subjectLabel} — ${data.name}`);
  const body = encodeURIComponent(formatContactBrief(data));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
