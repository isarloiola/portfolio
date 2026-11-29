import { ExternalLink, Mail } from "lucide-react";
import { ContactForm } from "@/components/interactive/ContactForm";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactChannels } from "@/data/contact";
import type { ContactChannelId } from "@/types/portfolio";

function ChannelIcon({ id }: { id: ContactChannelId }) {
  switch (id) {
    case "email":
      return <Mail className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4 text-accent" />;
    case "github":
      return <GitHubIcon className="h-4 w-4 text-accent" />;
    case "whatsapp":
      return <WhatsAppIcon className="h-4 w-4 text-accent" />;
  }
}

export function ContactSection() {
  return (
    <section id="contato" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contato"
          title="Vamos conversar sobre oportunidades ou projetos"
          description="Canal estruturado tanto para recrutadores e empresas interessadas em contratação quanto para negócios que precisam de sistemas e automações."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-foreground">
                  Como posso contribuir
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-foreground-secondary">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-foreground">
                        Recrutadores e empresas:
                      </strong>{" "}
                      oportunidades em desenvolvimento de sistemas, engenharia de software e tecnologia.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-foreground">
                        Clientes e operações:
                      </strong>{" "}
                      levantamento de sistemas internos, automações documentais e sites institucionais.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-3 rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Canais oficiais
                  </h3>
                  <span className="font-mono text-[11px] text-foreground-muted">
                    Verificados
                  </span>
                </div>

                <div className="space-y-2.5">
                  {contactChannels.map((channel) => (
                    <div
                      key={channel.id}
                      className="rounded-xl border border-border/80 bg-surface-elevated/50 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <ChannelIcon id={channel.id} />
                          <span className="text-sm font-medium text-foreground">
                            {channel.label}
                          </span>
                        </div>

                        {channel.configured && channel.href && channel.displayValue ? (
                          <a
                            href={channel.href}
                            target={channel.id === "email" ? undefined : "_blank"}
                            rel={
                              channel.id === "email"
                                ? undefined
                                : "noopener noreferrer"
                            }
                            className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                          >
                            <span>{channel.displayValue}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <Badge variant="subtle">A confirmar</Badge>
                        )}
                      </div>

                      {!channel.configured ? (
                        <p className="mt-1.5 text-xs text-foreground-muted">
                          {channel.helperText}
                        </p>
                      ) : null}
                    </div>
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
