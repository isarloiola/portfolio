import { describe, expect, it } from "vitest";
import { buildMailtoHref, formatContactBrief } from "@/lib/contact-brief";
import { contactFormSchema } from "@/lib/contact-schema";

describe("contact-schema and brief", () => {
  it("validates a complete contact payload", () => {
    const parsed = contactFormSchema.safeParse({
      name: "Maria Silva",
      email: "maria@empresa.com.br",
      subject: "sistema-personalizado",
      organization: "Empresa Exemplo",
      message: "Precisamos estruturar um sistema interno para controle operacional.",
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

  it("formats structured brief and builds mailto href", () => {
    const payload = {
      name: "Carlos Souza",
      email: "carlos@tech.dev",
      subject: "oportunidade-profissional" as const,
      organization: "Tech Corp",
      message: "Gostaríamos de agendar uma conversa sobre vaga de desenvolvimento.",
      website: "",
    };
    const brief = formatContactBrief(payload);
    expect(brief).toContain("Carlos Souza");
    expect(brief).toContain("Oportunidade profissional / Recrutamento");

    const href = buildMailtoHref("contato@exemplo.com", payload);
    expect(href).toMatch(/^mailto:contato@exemplo\.com\?subject=/);
    expect(href).toContain("body=");
  });
});
