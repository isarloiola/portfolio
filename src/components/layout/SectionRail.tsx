"use client";

import { useMemo } from "react";
import { navigationSections } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

export function SectionRail() {
  const sectionIds = useMemo(() => navigationSections.map((s) => s.id), []);
  const activeId = useActiveSection(sectionIds, "inicio");

  return (
    <aside
      aria-label="Indicador de seções da página"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 xl:flex"
    >
      <nav aria-label="Navegação rápida por seção">
        <ul className="flex flex-col items-end gap-2.5">
          {navigationSections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-label={`Ir para ${section.label}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center gap-2.5 rounded-full py-1 pr-1 pl-2 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span
                    className={cn(
                      "font-mono text-[11px] transition-all duration-150",
                      isActive
                        ? "translate-x-0 text-accent opacity-100"
                        : "translate-x-1 text-foreground-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                    )}
                  >
                    {section.index} {section.label}
                  </span>
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-150",
                      isActive
                        ? "h-2.5 w-2.5 bg-accent ring-4 ring-accent-soft"
                        : "h-1.5 w-1.5 bg-border-strong group-hover:bg-foreground-secondary",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
