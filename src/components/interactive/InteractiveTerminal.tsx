"use client";

import { RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import {
  executeTerminalCommand,
  getCommandSuggestions,
  type TerminalLine,
} from "@/lib/terminal-engine";

interface TerminalEntry {
  id: number;
  command?: string;
  lines: TerminalLine[];
}

const INITIAL_HISTORY: TerminalEntry[] = [
  {
    id: 0,
    lines: [
      {
        text: "Console interativo do portfólio — Isar Loiola (v1.0)",
        tone: "accent",
      },
      {
        text: "Digite 'help' para explorar projetos, trajetória, serviços, tema ou navegação.",
        tone: "muted",
      },
    ],
  },
];

const QUICK_COMMANDS = [
  "help",
  "about",
  "projects",
  "project autodocs-ultimate",
  "lab",
  "contact",
  "theme",
];

export function InteractiveTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const nextIdRef = useRef(1);
  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }

    const result = executeTerminalCommand(trimmed);

    setCommandHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryCursor(-1);
    setInput("");

    if (result.action?.type === "clear") {
      setEntries([]);
      return;
    }

    const entryId = nextIdRef.current++;
    setEntries((prev) => [
      ...prev,
      {
        id: entryId,
        command: trimmed,
        lines: result.output,
      },
    ]);

    if (result.action?.type === "theme") {
      if (result.action.mode === "toggle") {
        setTheme(resolvedTheme === "light" ? "dark" : "light");
      } else {
        setTheme(result.action.mode);
      }
    }

    if (result.action?.type === "navigate") {
      const targetId = result.action.href.replace(/^\/?#/, "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(result.action.href);
      }
    }

    window.setTimeout(() => {
      if (logRef.current) {
        logRef.current.scrollTop = logRef.current.scrollHeight;
      }
    }, 20);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (commandHistory.length === 0) return;
      const nextCursor = Math.min(historyCursor + 1, commandHistory.length - 1);
      setHistoryCursor(nextCursor);
      setInput(commandHistory[nextCursor] ?? "");
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
        return;
      }
      const nextCursor = historyCursor - 1;
      setHistoryCursor(nextCursor);
      setInput(commandHistory[nextCursor] ?? "");
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const suggestions = getCommandSuggestions(input);
      if (suggestions.length === 1 && suggestions[0]) {
        setInput(suggestions[0]);
      } else if (suggestions.length > 1) {
        const entryId = nextIdRef.current++;
        setEntries((prev) => [
          ...prev,
          {
            id: entryId,
            lines: [
              {
                text: `Sugestões: ${suggestions.join("  ")}`,
                tone: "muted",
              },
            ],
          },
        ]);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <TerminalIcon className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-foreground">
            isar@portfolio — shell de consulta
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setEntries(INITIAL_HISTORY);
            setInput("");
            inputRef.current?.focus();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground-secondary transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Reiniciar</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-border/80 bg-canvas/40 px-4 py-2.5">
        <span className="mr-1 self-center font-mono text-[11px] text-foreground-muted">
          Atalhos:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="cursor-pointer rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground-secondary transition-colors hover:border-accent/50 hover:text-accent"
          >
            {cmd}
          </button>
        ))}
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Saída do terminal interativo"
        onClick={() => inputRef.current?.focus()}
        className="max-h-80 min-h-56 cursor-text space-y-3 overflow-y-auto bg-canvas/85 p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
      >
        {entries.length === 0 ? (
          <p className="text-foreground-muted">
            Tela limpa. Digite <span className="text-accent">help</span> para listar os comandos.
          </p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command ? (
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent">$</span>
                  <span>{entry.command}</span>
                </div>
              ) : null}
              {entry.lines.map((line, index) => (
                <p
                  key={`${entry.id}-${index}`}
                  className={cn(
                    "whitespace-pre-wrap break-words",
                    line.tone === "accent" && "text-accent",
                    line.tone === "muted" && "text-foreground-muted",
                    line.tone === "success" && "text-status-live",
                    line.tone === "error" && "text-rose-500 dark:text-rose-400",
                    (!line.tone || line.tone === "default") &&
                      "text-foreground-secondary",
                  )}
                >
                  {line.text}
                </p>
              ))}
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border bg-surface px-4 py-3 font-mono text-xs sm:text-[13px]"
      >
        <label htmlFor="terminal-command-input" className="sr-only">
          Comando do terminal
        </label>
        <span className="shrink-0 text-accent" aria-hidden="true">
          isar@portfolio:~$
        </span>
        <input
          ref={inputRef}
          id="terminal-command-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite um comando (ex: help, projects, theme)"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-foreground placeholder:text-foreground-muted focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 cursor-pointer rounded-md border border-border bg-surface-elevated px-3 py-1 text-[11px] text-foreground-secondary transition-colors hover:border-accent/50 hover:text-accent"
        >
          Executar
        </button>
      </form>
    </div>
  );
}
