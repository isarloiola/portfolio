"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  ExternalLink,
  Lock,
  Play,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProjectSchematic } from "@/components/interactive/ProjectSchematic";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { LiveDot } from "@/components/ui/LiveDot";
import { TiltCard3D, type CardTone } from "@/components/ui/TiltCard3D";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

const AUTODOCS_STEPS = [
  {
    title: "1. Chatbot ou Painel",
    detail: "Vendedor agenda a entrega conversando no chatbot ou pelo painel.",
  },
  {
    title: "2. PDF ou XML lido",
    detail: "Extração automática de chassi, cliente e NF-e sem digitação manual.",
  },
  {
    title: "3. Pacote pronto",
    detail: "Preenche Word, Excel/LibreOffice e gera .zip ou PDF na hora.",
  },
  {
    title: "4. Tudo confirmado",
    detail: "Envia para Google Forms da filial e confirma via WhatsApp/E-mail.",
  },
];

function toneForProject(slug: string): CardTone {
  if (slug === "hokage22b") return "amber";
  if (slug === "cpd-core") return "emerald";
  if (slug === "orion-vision") return "accent";
  return "blue";
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const [techOpen, setTechOpen] = useState(false);
  const [simOpen, setSimOpen] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const statusVariant =
    project.status === "em-producao"
      ? "live"
      : project.status === "em-desenvolvimento"
        ? "accent"
        : "default";

  const isAutoDocs = project.slug === "autodocs-ultimate";

  return (
    <TiltCard3D
      tone={toneForProject(project.slug)}
      className={cn("p-5 sm:p-6", className)}
    >
      <article className="flex h-full flex-col justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={statusVariant}>
              {project.status === "em-producao" ? <LiveDot color="live" /> : null}
              {project.statusLabel}
            </Badge>

            <div className="flex items-center gap-2">
              {project.confidential ? (
                <Badge variant="confidential">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Privado</span>
                </Badge>
              ) : null}
              <span className="font-mono text-[11px] text-foreground-muted">
                {project.categoryLabel}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-foreground-secondary">{project.subtitle}</p>
          </div>

          {project.screenshot.src ? (
            <div className="overflow-hidden rounded-lg border border-border bg-canvas">
              {/* eslint-disable-next-line @next/next/no-img-element -- Exportação estática com basePath via withBasePath */}
              <img
                src={withBasePath(project.screenshot.src)}
                alt={project.screenshot.alt}
                width={1200}
                height={675}
                loading="lazy"
                className="h-44 w-full object-cover"
              />
            </div>
          ) : (
            <ProjectSchematic
              variant={project.screenshot.schematicVariant}
              title={project.title}
            />
          )}

          <p className="text-sm leading-relaxed text-foreground-secondary">
            {project.summary}
          </p>

          <div className="rounded-xl border border-border/70 bg-surface-elevated/50 px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
            <span className="font-semibold text-accent">Na prática: </span>
            {project.plainBenefit}
          </div>
        </div>

        <div className="mt-5 border-t border-border/80 pt-4">
          <AnimatePresence initial={false}>
            {simOpen && isAutoDocs ? (
              <motion.div
                key="sim-flow"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-4 overflow-hidden"
              >
                <div className="space-y-3 rounded-xl border border-accent/35 bg-canvas/85 p-3.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Simulação do fluxo de entrega
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSimStep((prev) => (prev + 1) % AUTODOCS_STEPS.length)
                      }
                      className="cursor-pointer rounded-md bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground hover:opacity-90"
                    >
                      Próxima etapa →
                    </button>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-4">
                    {AUTODOCS_STEPS.map((step, index) => {
                      const active = index === simStep;
                      return (
                        <button
                          key={step.title}
                          type="button"
                          onClick={() => setSimStep(index)}
                          className={cn(
                            "cursor-pointer rounded-lg border p-2.5 text-left transition-all",
                            active
                              ? "border-accent bg-accent-soft text-foreground"
                              : "border-border bg-surface text-foreground-muted hover:border-border-strong",
                          )}
                        >
                          <p className="font-semibold text-foreground">{step.title}</p>
                          <p className="mt-1 text-[11px] leading-snug text-foreground-secondary">
                            {step.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : null}

            {techOpen ? (
              <motion.div
                key="tech-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-4 overflow-hidden"
              >
                <div className="space-y-3 rounded-xl border border-border/80 bg-surface-elevated/60 p-3.5 text-xs">
                  {project.confirmedTechnologies.length > 0 ? (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        Tecnologias utilizadas
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.confirmedTechnologies.map((tech) => (
                          <Badge key={tech} variant="subtle">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <p className="leading-relaxed text-foreground-secondary">
                    {project.technicalNotes || project.technologyNote}
                  </p>

                  {project.repoUrl || project.apiDocsUrl ? (
                    <div className="flex flex-wrap gap-3 pt-1">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Código no GitHub</span>
                        </a>
                      ) : null}
                      {project.apiDocsUrl ? (
                        <a
                          href={project.apiDocsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                        >
                          <span>API Aberta (/construir)</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {isAutoDocs ? (
                <button
                  type="button"
                  onClick={() => setSimOpen((prev) => !prev)}
                  aria-expanded={simOpen}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md py-1 text-xs font-medium text-accent transition-opacity hover:opacity-85"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{simOpen ? "Fechar simulação" : "Simular entrega"}</span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => setTechOpen((prev) => !prev)}
                aria-expanded={techOpen}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md py-1 text-xs font-medium text-foreground-secondary transition-colors hover:text-foreground"
              >
                <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>
                  {techOpen ? "Ocultar detalhes técnicos" : "Ver detalhes técnicos"}
                </span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    techOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>Acessar site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              <Link
                href={`/projetos/${project.slug}/`}
                className="group/btn inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
              >
                <span>Ver projeto</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </TiltCard3D>
  );
}
