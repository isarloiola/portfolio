"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { AnimatedTabs, type TabOption } from "@/components/ui/AnimatedTabs";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import type { TimelineEntry, TimelineKind } from "@/types/portfolio";

interface InteractiveTimelineProps {
  entries: TimelineEntry[];
}

type FilterOption = "todos" | TimelineKind;

const FILTERS: Array<TabOption<FilterOption>> = [
  { id: "todos", label: "Tudo" },
  { id: "profissional", label: "Experiência" },
  { id: "academico", label: "Formação" },
  { id: "projetos", label: "Criações próprias" },
];

export function InteractiveTimeline({ entries }: InteractiveTimelineProps) {
  const [filter, setFilter] = useState<FilterOption>("todos");
  const [activeId, setActiveId] = useState<string>(entries[0]?.id ?? "");
  const listRef = useRef<HTMLOListElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 60%"],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const visibleEntries =
    filter === "todos"
      ? entries
      : entries.filter((entry) => entry.kind === filter);

  const handleFilterChange = (nextFilter: FilterOption) => {
    setFilter(nextFilter);
    const firstVisible =
      nextFilter === "todos"
        ? entries[0]
        : entries.find((e) => e.kind === nextFilter);
    if (firstVisible) {
      setActiveId(firstVisible.id);
    }
  };

  return (
    <div className="space-y-6">
      <AnimatedTabs
        tabs={FILTERS}
        activeId={filter}
        onChange={handleFilterChange}
        layoutId="timeline-filter-tab"
        ariaLabel="Filtrar linha do tempo por categoria"
      />

      <ol ref={listRef} className="relative space-y-4 pl-6 sm:pl-8">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-px bg-border"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: railScaleY }}
          className="absolute top-2 bottom-2 left-0 w-[2px] origin-top rounded-full bg-accent"
        />

        {visibleEntries.map((entry) => {
          const isOpen = activeId === entry.id;
          return (
            <li key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-6 -left-[29px] h-3 w-3 rounded-full border-2 transition-colors sm:-left-[37px]",
                  isOpen
                    ? "border-accent bg-accent ring-4 ring-accent-soft"
                    : "border-border-strong bg-canvas",
                )}
              />

              <div
                className={cn(
                  "rounded-2xl border bg-surface transition-all duration-200",
                  isOpen
                    ? "border-accent/45 shadow-sm"
                    : "border-border hover:-translate-y-0.5 hover:border-border-strong",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveId(isOpen ? "" : entry.id)}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={isOpen ? "accent" : "default"}>
                        {entry.kindLabel}
                      </Badge>
                      <span className="font-mono text-xs text-foreground-muted">
                        {entry.periodLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-foreground-secondary">{entry.context}</p>
                  </div>

                  <ChevronDown
                    className={cn(
                      "mt-1 h-5 w-5 shrink-0 text-foreground-muted transition-transform duration-200",
                      isOpen && "rotate-180 text-accent",
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 border-t border-border/80 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                        <p className="text-sm leading-relaxed text-foreground-secondary">
                          {entry.summary}
                        </p>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {entry.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 rounded-lg border border-border/70 bg-surface-elevated/50 px-3 py-2 text-xs text-foreground-secondary"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
