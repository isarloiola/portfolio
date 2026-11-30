"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Code2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { profileData } from "@/data/profile";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

const FACT_DETAILS: Record<string, string> = {
  Base: "Atendimento presencial e remoto a partir do Rio de Janeiro, mantendo comunicação próxima e transparente.",
  Formação:
    "Estudante de Análise e Desenvolvimento de Sistemas (Estácio), aplicando em projetos reais o que estudo em engenharia e dados.",
  Experiência:
    "Vivência direta no suporte de TI e desenvolvimento completo de ferramentas para operação empresarial e equipes em campo.",
  "Foco atual":
    "Construção de sistemas web sob medida, leitura automática de PDFs/documentos e APIs públicas de custo zero.",
};

const PRINCIPLE_EXAMPLES: Record<string, { label: string; href: string }> = {
  "problema-real": {
    label: "Aplicado no AutoDocs Ultimate — Sistema de Entregas",
    href: "/projetos/autodocs-ultimate/",
  },
  "clareza-arquitetural": {
    label: "Aplicado no CPD Core e na API aberta Hokage22B",
    href: "/projetos/cpd-core/",
  },
  "automacao-proposito": {
    label: "Leitura de PDFs e geração de .zip/.pdf sem digitação manual",
    href: "/projetos/autodocs-ultimate/",
  },
  "evolucao-continua": {
    label: "Portal Hokage22B e API v2 evoluídos de forma incremental",
    href: "/projetos/hokage22b/",
  },
};

function findMatchingProjects(tech: string) {
  const norm = tech.toLowerCase();
  return projects.filter((project) =>
    project.confirmedTechnologies.some((item) => {
      const low = item.toLowerCase();
      return (
        low === norm ||
        low.includes(norm) ||
        (norm === "sqlite" && low.includes("sqlite")) ||
        (norm === "rest apis" && low.includes("api")) ||
        (norm === "typescript" && project.slug === "hokage22b")
      );
    }),
  );
}

export function AboutSection() {
  const [openFact, setOpenFact] = useState<string | null>("Formação");
  const [openPrinciple, setOpenPrinciple] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<string>("Python");

  const matchedProjects = findMatchingProjects(selectedTech);

  return (
    <section id="sobre" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Sobre mim"
          title="Tecnologia pensada para facilitar o trabalho das pessoas"
          description={profileData.about.lead}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <Reveal>
              <div className="space-y-4 text-base leading-relaxed text-foreground-secondary">
                {profileData.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="pt-2">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-foreground-muted">
                  O que mais construo e estudo
                </p>
                <div className="flex flex-wrap gap-2">
                  {profileData.about.interests.map((interest) => (
                    <Badge key={interest} variant="default">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 rounded-2xl border border-border bg-surface/90 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Explorador de Tecnologias (clique em uma)</span>
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    Selecionado: {selectedTech}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {profileData.confirmedStack.map((group) => (
                    <div key={group.group} className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-foreground-muted">
                        {group.group}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((tech) => {
                          const isSelected = selectedTech === tech;
                          return (
                            <button
                              key={tech}
                              type="button"
                              onClick={() => setSelectedTech(tech)}
                              aria-pressed={isSelected}
                              className={cn(
                                "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] transition-all",
                                isSelected
                                  ? "border-accent bg-accent text-accent-foreground shadow-xs"
                                  : "border-border bg-surface-elevated/70 text-foreground-secondary hover:border-accent/50 hover:text-foreground",
                              )}
                            >
                              {tech}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-border/80 bg-canvas/80 p-3.5 text-xs">
                  {matchedProjects.length > 0 ? (
                    <div className="space-y-2">
                      <p className="font-mono text-[11px] text-foreground-muted">
                        Onde <strong className="text-foreground">{selectedTech}</strong> aparece nos projetos:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchedProjects.map((project) => (
                          <Link
                            key={project.slug}
                            href={`/projetos/${project.slug}/`}
                            className="inline-flex items-center gap-1 rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 font-medium text-accent hover:opacity-85"
                          >
                            <span>{project.title}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-foreground-secondary">
                      <strong className="text-foreground">{selectedTech}</strong> faz parte da minha base técnica para construção de sistemas, APIs e ambientes Linux/Web.
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {profileData.about.facts.map((fact) => {
                  const isOpen = openFact === fact.label;
                  return (
                    <TiltCard3D key={fact.label} tone="accent">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFact(isOpen ? null : fact.label)
                        }
                        className="flex w-full cursor-pointer flex-col p-4 text-left"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                            {fact.label}
                          </p>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 text-foreground-muted transition-transform duration-150",
                              isOpen && "rotate-180 text-accent",
                            )}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 font-display text-sm font-semibold text-foreground">
                          {fact.value}
                        </p>

                        <AnimatePresence initial={false}>
                          {isOpen && FACT_DETAILS[fact.label] ? (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18 }}
                              className="overflow-hidden pt-2 text-xs leading-relaxed text-foreground-secondary"
                            >
                              {FACT_DETAILS[fact.label]}
                            </motion.p>
                          ) : null}
                        </AnimatePresence>
                      </button>
                    </TiltCard3D>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profileData.about.principles.map((principle, idx) => {
              const isOpen = openPrinciple === principle.id;
              const example = PRINCIPLE_EXAMPLES[principle.id];
              return (
                <TiltCard3D key={principle.id} tone="amber">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenPrinciple(isOpen ? null : principle.id)
                    }
                    className="flex h-full w-full cursor-pointer flex-col justify-between p-5 text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-accent">
                          0{idx + 1}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-foreground-muted transition-transform duration-150",
                            isOpen && "rotate-180 text-accent",
                          )}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">
                        {principle.description}
                      </p>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && example ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden pt-3"
                        >
                          <Link
                            href={example.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                          >
                            <span>{example.label}</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </Link>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </button>
                </TiltCard3D>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
