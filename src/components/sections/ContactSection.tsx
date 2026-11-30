import { ExternalLink, Globe, Mail } from "lucide-react";
import { ContactForm } from "@/components/interactive/ContactForm";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  DEFAULT_WHATSAPP_HREF,
  WHATSAPP_DISPLAY,
  getConfiguredChannels,
} from "@/data/contact";
import type { ContactChannelId } from "@/types/portfolio";

function ChannelIcon({ id }: { id: ContactChannelId }) {
  switch (id) {
    case "whatsapp":
      return <WhatsAppIcon className="h-4 w-4 text-status-live" />;
    case "email":
      return <Mail className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "github":
      return <GitHubIcon className="h-4 w-4 text-accent" />;
    case "website":
      return <Globe className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4 text-accent" />;
  }
}

export function ContactSection() {
  const configuredChannels = getConfiguredChannels();

  return (
    <section id="contato" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contato"
          title="Vamos conversar?"
          description="Seja para contratar um sistema para sua empresa, tirar uma ideia do papel ou conversar sobre oportunidades de trabalho, fale comigo pelo canal que for mais prático para você."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-status-live/35 bg-surface p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-status-live">
                  Atendimento direto
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                  Prefere falar rápido no WhatsApp?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                  Clique abaixo para iniciar uma conversa direta comigo no WhatsApp ({WHATSAPP_DISPLAY}).
                </p>
                <a
                  href={DEFAULT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-status-live px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-3 rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-foreground">
                  Canais diretos
                </h3>

                <div className="space-y-2.5">
                  {configuredChannels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.href ?? "#"}
                      target={channel.id === "email" ? undefined : "_blank"}
                      rel={
                        channel.id === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface-elevated/50 p-3.5 transition-colors hover:border-accent/50"
                    >
                      <div className="flex items-center gap-3">
                        <ChannelIcon id={channel.id} />
                        <div>
                          <p className="text-xs text-foreground-muted">
                            {channel.label}
                          </p>
                          <p className="text-sm font-medium text-foreground">
                            {channel.displayValue}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-foreground-muted"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
