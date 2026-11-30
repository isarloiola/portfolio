"use client";

import { AnimatePresence, motion } from "motion/react";
import { Terminal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { InteractiveTerminal } from "@/components/interactive/InteractiveTerminal";
import { Button } from "@/components/ui/Button";

export function DevModeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("isar:open-dev-mode", handleOpen);
    return () => window.removeEventListener("isar:open-dev-mode", handleOpen);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const timer = window.setTimeout(() => {
      const input = document.getElementById("terminal-command-input");
      if (input instanceof HTMLInputElement) {
        input.focus({ preventScroll: true });
      }
    }, 120);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-mode-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl rounded-2xl border border-border bg-canvas p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg border border-accent/30 bg-accent-soft p-2 text-accent">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="dev-mode-title"
                    className="font-display text-base font-semibold text-foreground"
                  >
                    Modo Dev — Console Interativo
                  </h2>
                  <p className="text-xs text-foreground-secondary">
                    Atalho para recrutadores e devs consultarem projetos, stack e contatos por comandos.
                  </p>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Fechar Modo Dev"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <InteractiveTerminal />
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
