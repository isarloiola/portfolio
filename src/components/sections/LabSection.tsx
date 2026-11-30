"use client";

import { AnimatePresence, motion } from "motion/react";
import { Bot, Blocks, Cpu, Server, Workflow } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { labTracks } from "@/data/lab";
import { cn } from "@/lib/cn";
import type { LabIconName } from "@/types/portfolio";

const LAB_ICONS: Record<LabIconName, typeof Cpu> = {
  cpu: Cpu,
  workflow: Workflow,
  blocks: Blocks,
  server: Server,
  bot: Bot,
};

export function LabSection() {
  const [selectedId, setSelectedId] = useState<string>(labTracks[0]?.id ?? "ia");
  const activeTrack =
    labTracks.find((track) => track.id === selectedId) ?? labTracks[0]!;
  const ActiveIcon = LAB_ICONS[activeTrack.iconName];

  return (
    <section id="laboratorio" className="border-b border-border bg-surface/35 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04.1"
          eyebrow="Estudos e Experimentos"
          title="O que continuo pesquisando e testando"
          description="Áreas em que exploro novas ferramentas para criar soluções cada vez mais rápidas, simples e úteis."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Áreas de estudo"
            className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {labTracks.map((track) => {
              const Icon = LAB_ICONS[track.iconName];
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(track.id)}
                  className={cn(
                    "flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-150",
                    isSelected
                      ? "border-accent/50 bg-surface shadow-sm"
                      : "border-border bg-surface/60 hover:border-border-strong hover:bg-surface",
                  )}
                >
                  <div
                    className={cn(
                      "mt-0.5 rounded-lg border p-2 transition-colors",
                      isSelected
                        ? "border-accent/40 bg-accent-soft text-accent"
                        : "border-border bg-surface-elevated text-foreground-muted",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-foreground">
                        {track.area}
                      </span>
                      <span className="font-mono text-[10px] text-foreground-muted">
                        {track.status}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-foreground-secondary">
                      {track.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeTrack.area}
            className="min-w-0 lg:col-span-7"
          >
            <TiltCard3D tone="accent" className="p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-accent/30 bg-accent-soft p-2.5 text-accent">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-accent">
                          {activeTrack.area}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-foreground">
                          {activeTrack.title}
                        </h3>
                      </div>
                    </div>
                    <Badge variant="accent">{activeTrack.status}</Badge>
                  </div>

                  <div className="rounded-xl border border-border/80 bg-surface-elevated/60 px-4 py-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-foreground-muted">
                      Objetivo
                    </span>
                    <p className="mt-0.5 text-sm font-medium text-foreground">
                      {activeTrack.focus}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                    {activeTrack.description}
                  </p>

                  <div>
                    <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-foreground-muted">
                      Exemplos na prática
                    </p>
                    <ul className="space-y-2">
                      {activeTrack.explorations.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
}
