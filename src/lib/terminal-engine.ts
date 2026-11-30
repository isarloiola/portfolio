import { getConfiguredChannels } from "@/data/contact";
import { labTracks } from "@/data/lab";
import { navigationSections } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { getProjectBySlug, projects } from "@/data/projects";
import { serviceOfferings } from "@/data/services";
import { timelineEntries } from "@/data/timeline";

export type TerminalLineTone = "default" | "accent" | "muted" | "success" | "error";

export interface TerminalLine {
  text: string;
  tone?: TerminalLineTone;
}

export type TerminalAction =
  | { type: "clear" }
  | { type: "theme"; mode: "dark" | "light" | "toggle" }
  | { type: "navigate"; href: string };

export interface TerminalExecutionResult {
  output: TerminalLine[];
  action?: TerminalAction;
}

export const TERMINAL_COMMANDS = [
  "help",
  "about",
  "projects",
  "project",
  "experience",
  "lab",
  "services",
  "contact",
  "theme",
  "goto",
  "clear",
] as const;

export function executeTerminalCommand(rawInput: string): TerminalExecutionResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { output: [] };
  }

  const parts = trimmed.split(/\s+/);
  const command = (parts[0] ?? "").toLowerCase();
  const arg = parts.slice(1).join(" ").trim().toLowerCase();

  switch (command) {
    case "help":
    case "ajuda":
      return {
        output: [
          { text: "Comandos disponíveis neste portfólio (Modo Dev):", tone: "accent" },
          { text: "  about               — Apresentação, cidade e stack técnica" },
          { text: "  projects            — Lista dos 4 projetos publicados" },
          { text: "  project <slug>      — Detalhes técnicos (ex: project autodocs-ultimate)" },
          { text: "  experience          — Trajetória acadêmica, profissional e projetos" },
          { text: "  lab                 — Frentes de estudo e experimentação" },
          { text: "  services            — Possibilidades de desenvolvimento sob medida" },
          { text: "  contact             — WhatsApp, e-mail e links verificados" },
          { text: "  theme [dark|light]  — Alterna o tema visual da interface" },
          { text: "  goto <secao>        — Navega para uma seção (ex: goto projetos)" },
          { text: "  clear               — Limpa o histórico exibido no terminal" },
        ],
      };

    case "about":
    case "sobre":
      return {
        output: [
          { text: `${profileData.name} — ${profileData.role} (${profileData.location})`, tone: "accent" },
          { text: `"${profileData.positioning}"`, tone: "muted" },
          { text: profileData.about.lead },
          ...profileData.confirmedStack.map((group) => ({
            text: `  ${group.group}: ${group.items.join(", ")}`,
            tone: "muted" as const,
          })),
        ],
      };

    case "projects":
    case "projetos":
      return {
        output: [
          { text: `Projetos publicados (${projects.length}):`, tone: "accent" },
          ...projects.map((p) => ({
            text: `  [${p.slug}] ${p.title} — ${p.statusLabel}`,
            tone: p.featured ? ("success" as const) : ("default" as const),
          })),
          {
            text: "Use 'project <slug>' para stack e links ou 'goto projetos' para visualizar.",
            tone: "muted",
          },
        ],
      };

    case "project":
    case "projeto": {
      if (!arg) {
        return {
          output: [
            {
              text: `Informe o identificador do projeto. Slugs: ${projects.map((p) => p.slug).join(", ")}`,
              tone: "error",
            },
          ],
        };
      }
      const match = getProjectBySlug(arg);
      if (!match) {
        return {
          output: [
            {
              text: `Projeto '${arg}' não encontrado. Slugs: ${projects.map((p) => p.slug).join(", ")}`,
              tone: "error",
            },
          ],
        };
      }
      return {
        output: [
          { text: `${match.title} (${match.statusLabel})`, tone: "accent" },
          { text: `Resumo: ${match.plainBenefit}` },
          ...(match.confirmedTechnologies.length > 0
            ? [
                {
                  text: `Stack: ${match.confirmedTechnologies.join(", ")}`,
                  tone: "success" as const,
                },
              ]
            : [{ text: match.technologyNote, tone: "muted" as const }]),
          ...(match.repoUrl ? [{ text: `GitHub: ${match.repoUrl}`, tone: "muted" as const }] : []),
          ...(match.liveUrl ? [{ text: `Site: ${match.liveUrl}`, tone: "muted" as const }] : []),
          { text: `Página: /projetos/${match.slug}/`, tone: "accent" },
        ],
      };
    }

    case "experience":
    case "experiencia":
      return {
        output: [
          { text: "Trajetória profissional e acadêmica:", tone: "accent" },
          ...timelineEntries.map((entry) => ({
            text: `  [${entry.kindLabel}] ${entry.title} — ${entry.context}`,
          })),
        ],
      };

    case "lab":
    case "laboratorio":
      return {
        output: [
          { text: "Frentes de estudo e experimentação:", tone: "accent" },
          ...labTracks.map((track) => ({
            text: `  • ${track.area}: ${track.title} (${track.status})`,
          })),
        ],
      };

    case "services":
    case "servicos":
      return {
        output: [
          { text: "Como posso ajudar:", tone: "accent" },
          ...serviceOfferings.map((service) => ({
            text: `  • ${service.title} — ${service.scopeStatus}`,
          })),
          {
            text: "Use 'goto contato' para enviar uma mensagem direta.",
            tone: "muted",
          },
        ],
      };

    case "contact":
    case "contato": {
      const configured = getConfiguredChannels();
      return {
        output: [
          { text: "Canais de contato:", tone: "accent" },
          ...configured.map((ch) => ({
            text: `  • ${ch.label}: ${ch.displayValue}`,
            tone: "success" as const,
          })),
        ],
      };
    }

    case "theme":
    case "tema": {
      if (arg === "dark" || arg === "escuro") {
        return {
          output: [{ text: "Tema alterado para escuro.", tone: "success" }],
          action: { type: "theme", mode: "dark" },
        };
      }
      if (arg === "light" || arg === "claro") {
        return {
          output: [{ text: "Tema alterado para claro.", tone: "success" }],
          action: { type: "theme", mode: "light" },
        };
      }
      return {
        output: [{ text: "Alternando tema visual...", tone: "success" }],
        action: { type: "theme", mode: "toggle" },
      };
    }

    case "goto":
    case "ir": {
      if (!arg) {
        return {
          output: [
            {
              text: `Informe a seção: ${navigationSections.map((s) => s.id).join(", ")}`,
              tone: "error",
            },
          ],
        };
      }
      const section = navigationSections.find(
        (s) => s.id === arg || s.label.toLowerCase() === arg,
      );
      if (!section) {
        return {
          output: [
            {
              text: `Seção '${arg}' não encontrada. Opções: ${navigationSections.map((s) => s.id).join(", ")}`,
              tone: "error",
            },
          ],
        };
      }
      return {
        output: [{ text: `Navegando para #${section.id} (${section.label})...`, tone: "success" }],
        action: { type: "navigate", href: section.href },
      };
    }

    case "clear":
    case "limpar":
      return {
        output: [],
        action: { type: "clear" },
      };

    default:
      return {
        output: [
          {
            text: `Comando não reconhecido: '${command}'. Digite 'help' para listar os comandos disponíveis.`,
            tone: "error",
          },
        ],
      };
  }
}

export function getCommandSuggestions(rawInput: string): string[] {
  const value = rawInput.trimStart().toLowerCase();
  if (!value) {
    return [...TERMINAL_COMMANDS];
  }

  if (value.startsWith("project ") || value.startsWith("projeto ")) {
    const [, partial = ""] = value.split(/\s+/, 2);
    return projects
      .map((p) => p.slug)
      .filter((slug) => slug.startsWith(partial))
      .map((slug) => `project ${slug}`);
  }

  if (value.startsWith("goto ") || value.startsWith("ir ")) {
    const [, partial = ""] = value.split(/\s+/, 2);
    return navigationSections
      .map((s) => s.id)
      .filter((id) => id.startsWith(partial))
      .map((id) => `goto ${id}`);
  }

  return TERMINAL_COMMANDS.filter((cmd) => cmd.startsWith(value));
}
