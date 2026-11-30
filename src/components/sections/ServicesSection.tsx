"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Code2,
  Globe,
  Plug,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { AnimatedTabs, type TabOption } from "@/components/ui/AnimatedTabs";
import { Badge } from "@/components/ui/Badge";
import { StaggerContainer, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard3D, type CardTone } from "@/components/ui/TiltCard3D";
import { serviceOfferings } from "@/data/services";
import { cn } from "@/lib/cn";
import type { ContactSubjectKey, ServiceIconName } from "@/types/portfolio";

const SERVICE_ICONS: Record<ServiceIconName, typeof Code2> = {
  code: Code2,
  workflow: Workflow,
  building: Building2,
  globe: Globe,
  plug: Plug,
};

type ChallengeId = "todos" | "papelada" | "equipe" | "presenca";

const CHALLENGES: Array<TabOption<ChallengeId>> = [
  { id: "todos", label: "Todas as soluções" },
  { id: "papelada", label: "Planilhas e PDFs manuais" },
  { id: "equipe", label: "Equipe desorganizada" },
  { id: "presenca", label: "Preciso de site / integração" },
];

const CHALLENGE_SERVICE_MAP: Record<ChallengeId, string[]> = {
  todos: serviceOfferings.map((s) => s.id),
  papelada: ["automacao-processos", "integracao-sistemas"],
  equipe: ["sistemas-personalizados", "sistemas-internos"],
  presenca: ["sites-institucionais", "integracao-sistemas"],
};

const TONE_BY_SERVICE: Record<string, CardTone> = {
  "sistemas-personalizados": "blue",
  "automacao-processos": "amber",
  "sistemas-internos": "emerald",
  "sites-institucionais": "accent",
  "integracao-sistemas": "blue",
};

const PROCESS_STEPS = [
  "1. Conversa rápida para entender seu fluxo real",
  "2. Protótipo ou desenho simples para você aprovar",
  "3. Entrega acompanhada com ajustes práticos",
];

export function ServicesSection() {
  const [challenge, setChallenge] = useState<ChallengeId>("todos");
  const [openStepsId, setOpenStepsId] = useState<string | null>(null);

  const recommendedIds = CHALLENGE_SERVICE_MAP[challenge];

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

        <div className="mb-8 space-y-2.5 rounded-2xl border border-border bg-surface/80 p-4 sm:p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            Qual é o seu desafio hoje?
          </p>
          <AnimatedTabs
            tabs={CHALLENGES}
            activeId={challenge}
            onChange={setChallenge}
            layoutId="service-challenge-tab"
            ariaLabel="Filtrar serviços pelo seu desafio"
          />
        </div>

        <StaggerContainer className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceOfferings.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const isHighlighted = recommendedIds.includes(service.id);
            const stepsOpen = openStepsId === service.id;

            return (
              <StaggerItem key={service.id}>
                <TiltCard3D
                  tone={TONE_BY_SERVICE[service.id] ?? "accent"}
                  className={cn(
                    "p-6 transition-opacity duration-200",
                    !isHighlighted && "opacity-45 hover:opacity-90",
                  )}
                >
                  <article className="group flex h-full flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="rounded-xl border border-border bg-surface-elevated p-2.5 text-accent transition-transform duration-200 group-hover:scale-105">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <Badge variant={isHighlighted && challenge !== "todos" ? "accent" : "subtle"}>
                          {isHighlighted && challenge !== "todos"
                            ? "Recomendado"
                            : service.scopeStatus}
                        </Badge>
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

                    <div className="mt-5 space-y-3 border-t border-border/80 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenStepsId(stepsOpen ? null : service.id)
                        }
                        aria-expanded={stepsOpen}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-foreground-secondary hover:text-foreground"
                      >
                        <span>
                          {stepsOpen ? "Ocultar etapas" : "Como funciona (3 passos)"}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-150",
                            stepsOpen && "rotate-180 text-accent",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {stepsOpen ? (
                          <motion.ol
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="space-y-1 overflow-hidden rounded-lg border border-border/80 bg-canvas/75 p-2.5 text-[11px] text-foreground-secondary"
                          >
                            {PROCESS_STEPS.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </motion.ol>
                        ) : null}
                      </AnimatePresence>

                      <div>
                        <button
                          type="button"
                          onClick={() => handleSelectService(service.subjectKey)}
                          className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-85"
                        >
                          <span>Quero conversar sobre isso</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
