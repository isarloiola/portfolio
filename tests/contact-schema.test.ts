import { describe, expect, it } from "vitest";
import {
  buildMailtoHref,
  buildWhatsAppHref,
  formatContactBrief,
} from "@/lib/contact-brief";
import { contactFormSchema } from "@/lib/contact-schema";

describe("contact-schema and brief", () => {
  it("validates a complete contact payload", () => {
    const parsed = contactFormSchema.safeParse({
      name: "Maria Silva",
      email: "maria@empresa.com.br",
      subject: "sistema-personalizado",
      organization: "Empresa Exemplo",
      message: "Precisamos organizar nossos atendimentos internos.",
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects short name, invalid email, short message, and honeypot trap", () => {
    const parsed = contactFormSchema.safeParse({
      name: "A",
      email: "invalido",
      subject: "outro",
      message: "oi",
      website: "https://spam.example",
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const fields = parsed.error.issues.map((issue) => issue.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("message");
      expect(fields).toContain("website");
    }
  });

  it("builds friendly WhatsApp and mailto links", () => {
    const payload = {
      name: "Carlos Souza",
      email: "carlos@tech.dev",
      subject: "sistema-personalizado" as const,
      organization: "Tech Corp",
      message: "Gostaria de conversar sobre um sistema para nossa equipe.",
      website: "",
    };
    const preview = formatContactBrief(payload);
    expect(preview).toContain("Carlos Souza");
    expect(preview).toContain("Quero um sistema para minha empresa");

    const waHref = buildWhatsAppHref("5521985987820", payload);
    expect(waHref).toMatch(/^https:\/\/wa\.me\/5521985987820\?text=/);

    const mailHref = buildMailtoHref("contato@hokage22b.com", payload);
    expect(mailHref).toMatch(/^mailto:contato@hokage22b\.com\?subject=/);
  });
});
