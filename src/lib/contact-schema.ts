import { z } from "zod";
import type { ContactSubjectKey } from "@/types/portfolio";

export const CONTACT_SUBJECT_LABELS: Record<ContactSubjectKey, string> = {
  "sistema-personalizado": "Quero um sistema para minha empresa",
  "automacao-processos": "Quero automatizar tarefas ou documentos",
  "sistema-interno": "Quero um painel interno para minha equipe",
  "site-institucional": "Quero criar um site profissional",
  "integracao-sistemas": "Quero integrar ferramentas que já uso",
  "oportunidade-profissional": "Oportunidade profissional / Recrutamento",
  "demonstracao-projeto": "Quero conhecer melhor um projeto",
  outro: "Outro assunto",
};

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Por favor, informe seu nome.")
    .max(100, "O nome pode ter no máximo 100 caracteres."),
  email: z
    .string()
    .trim()
    .email("Informe um e-mail válido para retorno."),
  subject: z.enum([
    "sistema-personalizado",
    "automacao-processos",
    "sistema-interno",
    "site-institucional",
    "integracao-sistemas",
    "oportunidade-profissional",
    "demonstracao-projeto",
    "outro",
  ]),
  organization: z
    .string()
    .trim()
    .max(120, "O nome da empresa pode ter no máximo 120 caracteres.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Conte em poucas palavras como posso ajudar (mínimo de 10 caracteres).")
    .max(2000, "A mensagem pode ter no máximo 2000 caracteres."),
  website: z
    .string()
    .max(0, "Envio bloqueado pela verificação antispam.")
    .optional()
    .or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
