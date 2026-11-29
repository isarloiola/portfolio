"use client";

import {
  Check,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  Send,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { getPrimaryEmail } from "@/data/contact";
import { cn } from "@/lib/cn";
import { buildMailtoHref, formatContactBrief } from "@/lib/contact-brief";
import {
  CONTACT_SUBJECT_LABELS,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { CONTACT_ENDPOINT } from "@/lib/site-config";
import type { ContactSubjectKey } from "@/types/portfolio";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface SubmissionOutcome {
  mode: "endpoint-sent" | "mailto-ready" | "static-brief";
  briefText: string;
  mailtoHref?: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "oportunidade-profissional",
  organization: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmissionOutcome | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<{ subject?: ContactSubjectKey }>;
      const nextSubject = custom.detail?.subject;
      if (nextSubject && nextSubject in CONTACT_SUBJECT_LABELS) {
        setValues((prev) => ({ ...prev, subject: nextSubject }));
        setOutcome(null);
      }
    };

    window.addEventListener("isar:prefill-contact", handlePrefill);
    return () => window.removeEventListener("isar:prefill-contact", handlePrefill);
  }, []);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    const validData = parsed.data;
    const briefText = formatContactBrief(validData);

    if (CONTACT_ENDPOINT) {
      setIsSubmitting(true);
      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: validData.name,
            email: validData.email,
            subject: CONTACT_SUBJECT_LABELS[validData.subject],
            organization: validData.organization || "",
            message: validData.message,
          }),
        });

        if (!response.ok) {
          throw new Error("Endpoint indisponível no momento.");
        }

        setOutcome({
          mode: "endpoint-sent",
          briefText,
        });
      } catch {
        setSubmitError(
          "Não foi possível concluir o envio remoto agora. Você ainda pode copiar ou baixar o briefing estruturado abaixo.",
        );
        const primaryEmail = getPrimaryEmail();
        setOutcome({
          mode: primaryEmail ? "mailto-ready" : "static-brief",
          briefText,
          ...(primaryEmail
            ? { mailtoHref: buildMailtoHref(primaryEmail, validData) }
            : {}),
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    const primaryEmail = getPrimaryEmail();
    if (primaryEmail) {
      setOutcome({
        mode: "mailto-ready",
        briefText,
        mailtoHref: buildMailtoHref(primaryEmail, validData),
      });
      return;
    }

    setOutcome({
      mode: "static-brief",
      briefText,
    });
  };

  const handleCopyBrief = async () => {
    if (!outcome) return;
    try {
      await navigator.clipboard.writeText(outcome.briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setSubmitError("Não foi possível acessar a área de transferência do navegador.");
    }
  };

  const handleDownloadBrief = () => {
    if (!outcome) return;
    const blob = new Blob([outcome.briefText], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "briefing-contato-isar-loiola.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block font-mono text-xs uppercase tracking-wider text-foreground-secondary"
            >
              Nome *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Seu nome completo"
              className={cn(
                "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none",
                errors.name ? "border-rose-500" : "border-border",
              )}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                role="alert"
                className="text-xs text-rose-500 dark:text-rose-400"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs uppercase tracking-wider text-foreground-secondary"
            >
              E-mail *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="voce@empresa.com"
              className={cn(
                "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none",
                errors.email ? "border-rose-500" : "border-border",
              )}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                role="alert"
                className="text-xs text-rose-500 dark:text-rose-400"
              >
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="block font-mono text-xs uppercase tracking-wider text-foreground-secondary"
            >
              Assunto *
            </label>
            <select
              id="contact-subject"
              name="subject"
              value={values.subject}
              onChange={(e) =>
                updateField("subject", e.target.value as ContactSubjectKey)
              }
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              {Object.entries(CONTACT_SUBJECT_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-organization"
              className="block font-mono text-xs uppercase tracking-wider text-foreground-secondary"
            >
              Empresa / Contexto
            </label>
            <input
              id="contact-organization"
              name="organization"
              type="text"
              value={values.organization ?? ""}
              onChange={(e) => updateField("organization", e.target.value)}
              placeholder="Opcional"
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Campo honeypot invisível para proteção básica contra bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ""}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs uppercase tracking-wider text-foreground-secondary"
          >
            Mensagem / Escopo *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Descreva a oportunidade profissional, o problema operacional ou o projeto que deseja discutir..."
            className={cn(
              "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none",
              errors.message ? "border-rose-500" : "border-border",
            )}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="text-xs text-rose-500 dark:text-rose-400"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <p
            role="alert"
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-500 dark:text-rose-400"
          >
            {submitError}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="submit" disabled={isSubmitting} size="lg">
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>
              {isSubmitting ? "Processando..." : "Validar e estruturar contato"}
            </span>
          </Button>

          {outcome ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setValues(INITIAL_VALUES);
                setErrors({});
                setOutcome(null);
                setSubmitError(null);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpar</span>
            </Button>
          ) : null}
        </div>
      </form>

      {outcome ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 space-y-4 rounded-xl border border-accent/35 bg-surface-elevated/80 p-4 sm:p-5"
        >
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {outcome.mode === "endpoint-sent"
                ? "Mensagem enviada via endpoint configurado"
                : outcome.mode === "mailto-ready"
                  ? "Briefing validado — pronto para envio por e-mail"
                  : "Briefing validado (modo estático sem servidor)"}
            </p>
            <p className="text-xs leading-relaxed text-foreground-secondary">
              {outcome.mode === "endpoint-sent"
                ? "Sua mensagem foi transmitida com sucesso. Abaixo está uma cópia do resumo enviado."
                : outcome.mode === "mailto-ready"
                  ? "Clique no botão abaixo para abrir seu cliente de e-mail já preenchido ou copie o briefing estruturado."
                  : "Como este site roda em hospedagem estática e o endereço de envio direto ainda não foi configurado, o formulário não envia e-mails automaticamente. Você já pode copiar ou baixar o resumo validado abaixo."}
            </p>
          </div>

          <pre className="max-h-48 overflow-auto rounded-lg border border-border bg-canvas p-3 font-mono text-[11px] leading-relaxed text-foreground-secondary">
            {outcome.briefText}
          </pre>

          <div className="flex flex-wrap gap-2.5">
            {outcome.mailtoHref ? (
              <a
                href={outcome.mailtoHref}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-3.5 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Abrir no cliente de e-mail</span>
              </a>
            ) : null}

            <Button type="button" variant="secondary" size="sm" onClick={handleCopyBrief}>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-status-live" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Briefing copiado" : "Copiar briefing"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadBrief}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Baixar .txt</span>
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
