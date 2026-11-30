"use client";

import {
  ArrowRight,
  Building2,
  Code2,
  Globe,
  Plug,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { StaggerContainer, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceOfferings } from "@/data/services";
import type { ContactSubjectKey, ServiceIconName } from "@/types/portfolio";

const SERVICE_ICONS: Record<ServiceIconName, typeof Code2> = {
  code: Code2,
  workflow: Workflow,
  building: Building2,
  globe: Globe,
  plug: Plug,
};

export function ServicesSection() {
  const handleSelectService = (subjectKey: ContactSubjectKey) => {
    window.dispatchEvent(
      new CustomEvent("isar:prefill-contact", {
        detail: { subject: subjectKey },
      }),
    );

    const contactEl = document.getElementById("contato");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const nameInput = document.getElementById("contact-name");
    if (nameInput instanceof HTMLInputElement) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 260);
    }
  };

  return (
    <section id="servicos" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Como posso ajudar"
          title="Serviços e soluções para o seu negócio"
          description="Conversamos primeiro sobre a sua necessidade para entender o que realmente faz sentido construir — sem promessas irreais e com foco em resolver o problema."
        />

        <StaggerContainer className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceOfferings.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <StaggerItem key={service.id}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="rounded-xl border border-border bg-surface-elevated p-2.5 text-accent transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <Badge variant="subtle">{service.scopeStatus}</Badge>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                        {service.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 border-t border-border/80 pt-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-foreground-secondary"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectService(service.subjectKey)}
                      className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-accent transition-opacity hover:opacity-85"
                    >
                      <span>Quero conversar sobre isso</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
