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
          { text: "Comandos disponíveis neste portfólio:", tone: "accent" },
          { text: "  about               — Apresentação profissional e trajetória" },
          { text: "  projects            — Lista dos projetos cadastrados" },
          { text: "  project <slug>      — Detalhes rápidos (ex: project entregas-tecnicas)" },
          { text: "  experience          — Linha do tempo profissional e acadêmica" },
          { text: "  lab                 — Frentes de experimentação e pesquisa" },
          { text: "  services            — Possibilidades de contratação e escopo" },
          { text: "  contact             — Status dos canais e acesso ao formulário" },
          { text: "  theme [dark|light]  — Alterna o tema visual da interface" },
          { text: "  goto <secao>        — Navega para uma seção (ex: goto projetos)" },
          { text: "  clear               — Limpa o histórico exibido no terminal" },
        ],
      };

    case "about":
    case "sobre":
      return {
        output: [
          { text: `${profileData.name} — ${profileData.role}`, tone: "accent" },
          { text: `"${profileData.positioning}"`, tone: "muted" },
          { text: profileData.about.lead },
          {
            text: `Interesses: ${profileData.about.interests.join(" · ")}`,
            tone: "muted",
          },
        ],
      };

    case "projects":
    case "projetos":
      return {
        output: [
          { text: `Projetos registrados (${projects.length}):`, tone: "accent" },
          ...projects.map((p) => ({
            text: `  [${p.slug}] ${p.title} — ${p.statusLabel}`,
            tone: p.featured ? ("success" as const) : ("default" as const),
          })),
          {
            text: "Use 'project <slug>' para resumo ou 'goto projetos' para visualizar os cards.",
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
              text: `Informe o identificador do projeto. Slugs disponíveis: ${projects.map((p) => p.slug).join(", ")}`,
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
              text: `Projeto '${arg}' não encontrado. Slugs disponíveis: ${projects.map((p) => p.slug).join(", ")}`,
              tone: "error",
            },
          ],
        };
      }
      return {
        output: [
          { text: `${match.title} (${match.statusLabel})`, tone: "accent" },
          { text: `Categoria: ${match.categoryLabel}`, tone: "muted" },
          { text: `Problema: ${match.problem}` },
          { text: `Solução: ${match.solution}` },
          ...(match.confirmedTechnologies.length > 0
            ? [
                {
                  text: `Tecnologias confirmadas: ${match.confirmedTechnologies.join(", ")}`,
                  tone: "success" as const,
                },
              ]
            : [{ text: match.technologyNote, tone: "muted" as const }]),
          { text: `Página do projeto: /projetos/${match.slug}/`, tone: "accent" },
        ],
      };
    }

    case "experience":
    case "experiencia":
      return {
        output: [
          { text: "Linha do tempo profissional e acadêmica:", tone: "accent" },
          ...timelineEntries.map((entry) => ({
            text: `  [${entry.kindLabel}] ${entry.title} — ${entry.context}`,
          })),
        ],
      };

    case "lab":
    case "laboratorio":
      return {
        output: [
          { text: "Laboratório de experimentação tecnológica:", tone: "accent" },
          ...labTracks.map((track) => ({
            text: `  • ${track.area}: ${track.title} (${track.status})`,
          })),
        ],
      };

    case "services":
    case "servicos":
      return {
        output: [
          { text: "Possibilidades de atuação e contratação:", tone: "accent" },
          ...serviceOfferings.map((service) => ({
            text: `  • ${service.title} — ${service.scopeStatus}`,
          })),
          {
            text: "Use 'goto contato' para enviar um briefing de escopo.",
            tone: "muted",
          },
        ],
      };

    case "contact":
    case "contato": {
      const configured = getConfiguredChannels();
      if (configured.length === 0) {
        return {
          output: [
            { text: "Canais de contato:", tone: "accent" },
            {
              text: "Canais externos diretos ainda estão em configuração no portfólio.",
              tone: "muted",
            },
            {
              text: "O formulário validado na seção Contato está ativo para estruturar e encaminhar sua mensagem.",
            },
            { text: "Dica: execute 'goto contato' para ir direto ao formulário.", tone: "muted" },
          ],
        };
      }
      return {
        output: [
          { text: "Canais configurados:", tone: "accent" },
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
          output: [{ text: "Tema alterado para escuro (grafite).", tone: "success" }],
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
