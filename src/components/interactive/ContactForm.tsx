"use client";

import { Check, Copy, Mail, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { getPrimaryEmail, getWhatsAppNumber } from "@/data/contact";
import { cn } from "@/lib/cn";
import {
  buildMailtoHref,
  buildWhatsAppHref,
  formatContactBrief,
} from "@/lib/contact-brief";
import {
  CONTACT_SUBJECT_LABELS,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { CONTACT_ENDPOINT } from "@/lib/site-config";
import type { ContactSubjectKey } from "@/types/portfolio";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface SubmissionOutcome {
  mode: "endpoint-sent" | "direct-ready";
  messagePreview: string;
  whatsappHref: string;
  mailtoHref: string | null;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "sistema-personalizado",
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
    const messagePreview = formatContactBrief(validData);
    const primaryEmail = getPrimaryEmail();
    const whatsappHref = buildWhatsAppHref(getWhatsAppNumber(), validData);
    const mailtoHref = primaryEmail ? buildMailtoHref(primaryEmail, validData) : null;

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
          messagePreview,
          whatsappHref,
          mailtoHref,
        });
      } catch {
        setSubmitError(
          "Não foi possível enviar automaticamente agora. Você pode enviar com 1 clique pelo WhatsApp ou E-mail logo abaixo.",
        );
        setOutcome({
          mode: "direct-ready",
          messagePreview,
          whatsappHref,
          mailtoHref,
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setOutcome({
      mode: "direct-ready",
      messagePreview,
      whatsappHref,
      mailtoHref,
    });
  };

  const handleCopyMessage = async () => {
    if (!outcome) return;
    try {
      await navigator.clipboard.writeText(outcome.messagePreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setSubmitError("Não foi possível copiar automaticamente. Selecione o texto abaixo.");
    }
  };

  const completedSteps = [
    values.name.trim().length >= 2,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()),
    Boolean(values.subject),
    values.message.trim().length >= 10,
  ].filter(Boolean).length;

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <div className="mb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Envie sua mensagem
          </h3>
          <span className="font-mono text-[11px] text-accent">
            {completedSteps}/4 campos prontos
          </span>
        </div>
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated"
        >
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${(completedSteps / 4) * 100}%` }}
          />
        </div>
        <p className="text-sm text-foreground-secondary">
          Preencha os campos abaixo e escolha se prefere mandar direto pelo WhatsApp ou por e-mail.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium text-foreground-secondary"
            >
              Seu nome *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Ex: João Silva"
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
              className="block text-xs font-medium text-foreground-secondary"
            >
              Seu e-mail *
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
              className="block text-xs font-medium text-foreground-secondary"
            >
              Como posso ajudar? *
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
              className="block text-xs font-medium text-foreground-secondary"
            >
              Empresa ou projeto (opcional)
            </label>
            <input
              id="contact-organization"
              name="organization"
              type="text"
              value={values.organization ?? ""}
              onChange={(e) => updateField("organization", e.target.value)}
              placeholder="Nome da empresa, se houver"
              className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Campo oculto para proteção simples contra envios automáticos */}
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
            className="block text-xs font-medium text-foreground-secondary"
          >
            Sua mensagem *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Explique com suas palavras o que você precisa ou a oportunidade que deseja conversar..."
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

        <div className="pt-1">
          <Button type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-auto">
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>
              {isSubmitting ? "Preparando..." : "Continuar para enviar"}
            </span>
          </Button>
        </div>
      </form>

      {outcome ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 space-y-4 rounded-xl border border-accent/35 bg-surface-elevated/80 p-4 sm:p-5"
        >
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-foreground">
              {outcome.mode === "endpoint-sent"
                ? "Mensagem enviada com sucesso!"
                : "Mensagem pronta para enviar!"}
            </p>
            <p className="text-xs leading-relaxed text-foreground-secondary">
              {outcome.mode === "endpoint-sent"
                ? "Recebi seus dados e retornarei pelo e-mail informado. Se preferir, também pode chamar direto no WhatsApp:"
                : "Escolha abaixo como deseja enviar sua mensagem com 1 clique (ela já vai preenchida):"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={outcome.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-status-live px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Enviar pelo WhatsApp</span>
            </a>

            {outcome.mailtoHref ? (
              <a
                href={outcome.mailtoHref}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Enviar por e-mail</span>
              </a>
            ) : null}

            <Button type="button" variant="outline" size="md" onClick={handleCopyMessage}>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-status-live" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Texto copiado" : "Copiar texto"}</span>
            </Button>
          </div>

          <pre className="max-h-40 w-full max-w-full overflow-auto rounded-lg border border-border bg-canvas p-3 font-sans text-xs leading-relaxed break-words whitespace-pre-wrap text-foreground-secondary">
            {outcome.messagePreview}
          </pre>
        </div>
      ) : null}
    </div>
  );
}
