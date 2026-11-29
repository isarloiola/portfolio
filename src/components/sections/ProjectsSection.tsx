"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/interactive/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import type { ProjectCategory } from "@/types/portfolio";

type FilterValue = "todos" | ProjectCategory;

const PROJECT_FILTERS: Array<{ id: FilterValue; label: string }> = [
  { id: "todos", label: "Todos" },
  { id: "sistemas-corporativos", label: "Sistemas Corporativos" },
  { id: "gestao-operacional", label: "Gestão Operacional" },
  { id: "ecossistema-web3", label: "Ecossistema Web3" },
  { id: "automacao-documental", label: "Automação Documental" },
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("todos");

  const filteredProjects =
    selectedCategory === "todos"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projetos" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Projetos"
          title="Sistemas e ecossistemas em construção e operação"
          description="Cada projeto apresenta contexto, problema real, solução proposta e estado atual com transparência — preservando confidencialidade onde aplicável e sem métricas fictícias."
        />

        <div
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          className="mb-8 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const selected = selectedCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedCategory(filter.id)}
                className={cn(
                  "cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors",
                  selected
                    ? "border-accent/50 bg-accent-soft text-accent"
                    : "border-border bg-surface text-foreground-secondary hover:border-border-strong hover:text-foreground",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
