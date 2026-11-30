import type { ContactChannel } from "@/types/portfolio";

export const WHATSAPP_NUMBER = "5521985987820";
export const WHATSAPP_DISPLAY = "(21) 98598-7820";
export const PRIMARY_EMAIL = "contato@hokage22b.com";

export const DEFAULT_WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá Isar! Vim pelo seu portfólio e gostaria de conversar.",
)}`;

export const contactChannels: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp direto",
    displayValue: WHATSAPP_DISPLAY,
    href: DEFAULT_WHATSAPP_HREF,
    configured: true,
    helperText: "Atendimento rápido para tirar dúvidas sobre projetos ou vagas.",
  },
  {
    id: "email",
    label: "E-mail",
    displayValue: PRIMARY_EMAIL,
    href: `mailto:${PRIMARY_EMAIL}`,
    configured: true,
    helperText: "Ideal para propostas, recrutamento e envio de escopo.",
  },
  {
    id: "github",
    label: "GitHub",
    displayValue: "github.com/isarloiola",
    href: "https://github.com/isarloiola",
    configured: true,
    helperText: "Código aberto e projetos técnicos publicados.",
  },
  {
    id: "website",
    label: "Hokage22B",
    displayValue: "hokage22b.com",
    href: "https://hokage22b.com",
    configured: true,
    helperText: "Portal de conteúdos, e-books e API aberta.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    displayValue: null,
    href: null,
    configured: false,
    helperText: "Perfil em atualização.",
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

export function getWhatsAppNumber(): string {
  return WHATSAPP_NUMBER;
}
