"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { ProjectSchematic } from "@/components/interactive/ProjectSchematic";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const statusVariant =
    project.status === "em-producao"
      ? "live"
      : project.status === "em-desenvolvimento"
        ? "accent"
        : "default";

  return (
    <article
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong sm:p-6",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),var(--accent-soft),transparent_65%)]",
      )}
    >
      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={statusVariant}>
            {project.status === "em-producao" ? (
              <span
                className="h-1.5 w-1.5 rounded-full bg-status-live"
                aria-hidden="true"
              />
            ) : null}
            {project.statusLabel}
          </Badge>

          <div className="flex items-center gap-2">
            {project.confidential ? (
              <Badge variant="confidential">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Confidencial</span>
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

        {project.confirmedTechnologies.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {project.confirmedTechnologies.map((tech) => (
              <Badge key={tech} variant="subtle">
                {tech}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="font-mono text-[11px] leading-relaxed text-foreground-muted">
            {project.technologyNote}
          </p>
        )}
      </div>

      <div className="relative z-10 mt-5 border-t border-border/80 pt-4">
        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-4 overflow-hidden"
            >
              <div className="space-y-2.5 rounded-xl border border-border/80 bg-surface-elevated/60 p-3.5 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    Problema abordado
                  </span>
                  <p className="mt-0.5 leading-relaxed text-foreground-secondary">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    Funcionalidades-chave
                  </span>
                  <ul className="mt-1 space-y-1 text-foreground-secondary">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md py-1 font-mono text-xs text-foreground-secondary transition-colors hover:text-foreground"
          >
            <span>{expanded ? "Ocultar resumo" : "Resumo rápido"}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                expanded && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>

          <Link
            href={`/projetos/${project.slug}/`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
          >
            <span>Ver detalhes</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
