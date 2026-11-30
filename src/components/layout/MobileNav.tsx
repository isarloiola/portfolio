"use client";

import { AnimatePresence, motion } from "motion/react";
import { Terminal, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { PaletteSwitcher } from "@/components/layout/PaletteSwitcher";
import { MonogramLogo } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { NavSectionItem } from "@/types/portfolio";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  sections: NavSectionItem[];
  activeId: string;
  onOpenDevMode: () => void;
}

export function MobileNav({
  open,
  onClose,
  sections,
  activeId,
  onOpenDevMode,
}: MobileNavProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 flex w-full max-w-xs flex-col border-l border-border bg-canvas p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <MonogramLogo className="h-7 w-7" />
                <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                  Isar Loiola
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>

            <ul className="mt-6 flex flex-1 flex-col gap-1.5 overflow-y-auto">
              {sections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <Link
                      href={section.href}
                      onClick={onClose}
                      className={cn(
                        "flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent-soft text-accent"
                          : "text-foreground-secondary hover:bg-surface-elevated hover:text-foreground",
                      )}
                    >
                      <span>{section.label}</span>
                      <span className="font-mono text-xs text-foreground-muted">
                        {section.index}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground-secondary">
                  Paleta de cores
                </span>
                <PaletteSwitcher />
              </div>

              <Button
                variant="ghost"
                className="w-full justify-center text-xs"
                onClick={() => {
                  onClose();
                  onOpenDevMode();
                }}
              >
                <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Modo Dev (terminal)</span>
              </Button>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
