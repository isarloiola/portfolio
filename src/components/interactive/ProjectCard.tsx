"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Code2, ExternalLink, Lock } from "lucide-react";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { ProjectSchematic } from "@/components/interactive/ProjectSchematic";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const [techOpen, setTechOpen] = useState(false);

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
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong sm:p-6",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),var(--accent-soft),transparent_65%)]",
        className,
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

      <div className="relative z-10 mt-5 border-t border-border/80 pt-4">
        <AnimatePresence initial={false}>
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

                {project.repoUrl || project.liveUrl || project.apiDocsUrl ? (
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
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                      >
                        <span>Acessar site</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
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
    </article>
  );
}
