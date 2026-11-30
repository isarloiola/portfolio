"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface AnimatedTabsProps<T extends string> {
  tabs: Array<TabOption<T>>;
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  ariaLabel: string;
  className?: string;
}

export function AnimatedTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  layoutId,
  ariaLabel,
  className,
}: AnimatedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {tabs.map((tab) => {
        const selected = activeId === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors",
              selected
                ? "border-transparent text-accent"
                : "border-border bg-surface text-foreground-secondary hover:border-border-strong hover:text-foreground",
            )}
          >
            {selected ? (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-lg border border-accent/45 bg-accent-soft"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
