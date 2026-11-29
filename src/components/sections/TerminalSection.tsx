import { InteractiveTerminal } from "@/components/interactive/InteractiveTerminal";
import { Reveal } from "@/components/ui/Reveal";

export function TerminalSection() {
  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="border-b border-border bg-surface/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Interface Interativa
            </p>
            <h2
              id="terminal-heading"
              className="font-display text-2xl font-semibold tracking-tight text-foreground"
            >
              Explore o portfólio por linha de comando
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              Consulte resumo profissional, projetos, laboratório e canais de contato com comandos reais da aplicação. Use{" "}
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                Tab
              </kbd>{" "}
              para autocompletar e as setas{" "}
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                ↑
              </kbd>{" "}
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                ↓
              </kbd>{" "}
              para navegar no histórico.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <InteractiveTerminal />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
