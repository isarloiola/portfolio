import { z } from "zod";
import type { ContactSubjectKey } from "@/types/portfolio";

export const CONTACT_SUBJECT_LABELS: Record<ContactSubjectKey, string> = {
  "oportunidade-profissional": "Oportunidade profissional / Recrutamento",
  "sistema-personalizado": "Desenvolvimento de sistema personalizado",
  "automacao-processos": "Automação de processos e documentos",
  "sistema-interno": "Sistema interno empresarial",
  "site-institucional": "Site institucional",
  "integracao-sistemas": "Integração de sistemas",
  "demonstracao-projeto": "Apresentação técnica de projeto",
  outro: "Outro assunto",
};

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome (mínimo de 2 caracteres).")
    .max(100, "O nome pode ter no máximo 100 caracteres."),
  email: z
    .string()
    .trim()
    .email("Informe um endereço de e-mail válido."),
  subject: z.enum([
    "oportunidade-profissional",
    "sistema-personalizado",
    "automacao-processos",
    "sistema-interno",
    "site-institucional",
    "integracao-sistemas",
    "demonstracao-projeto",
    "outro",
  ]),
  organization: z
    .string()
    .trim()
    .max(120, "Empresa ou organização pode ter no máximo 120 caracteres.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(15, "Descreva sua demanda ou mensagem com pelo menos 15 caracteres.")
    .max(2000, "A mensagem pode ter no máximo 2000 caracteres."),
  website: z
    .string()
    .max(0, "Envio bloqueado pela verificação antispam.")
    .optional()
    .or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
