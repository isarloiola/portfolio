import type { ContactChannel } from "@/types/portfolio";

/**
 * Canais oficiais de contato.
 * Mantidos explicitamente como não configurados até confirmação formal pelo proprietário.
 * Preencha displayValue, href e altere configured para true quando desejar publicar.
 */
export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    label: "E-mail",
    displayValue: null,
    href: null,
    configured: false,
    helperText: "Canal direto será exibido após confirmação do endereço oficial.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    displayValue: null,
    href: null,
    configured: false,
    helperText: "Perfil profissional em preparação para vínculo público.",
  },
  {
    id: "github",
    label: "GitHub",
    displayValue: null,
    href: null,
    configured: false,
    helperText: "Repositórios públicos em organização para divulgação.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    displayValue: null,
    href: null,
    configured: false,
    helperText: "Atendimento via WhatsApp habilitado apenas mediante número autorizado.",
  },
];

export function getConfiguredChannels(): ContactChannel[] {
  return contactChannels.filter(
    (channel) => channel.configured && Boolean(channel.href) && Boolean(channel.displayValue),
  );
}

export function getPrimaryEmail(): string | null {
  const emailChannel = contactChannels.find(
    (channel) => channel.id === "email" && channel.configured && channel.displayValue,
  );
  return emailChannel?.displayValue ?? null;
}
