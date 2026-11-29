import { describe, expect, it } from "vitest";
import {
  executeTerminalCommand,
  getCommandSuggestions,
} from "@/lib/terminal-engine";

describe("terminal-engine", () => {
  it("lists available commands on help", () => {
    const result = executeTerminalCommand("help");
    expect(result.output.length).toBeGreaterThan(5);
    expect(result.output[0]?.text).toContain("Comandos disponíveis");
  });

  it("returns profile summary on about", () => {
    const result = executeTerminalCommand("about");
    expect(result.output.some((l) => l.text.includes("Isar Loiola"))).toBe(true);
  });

  it("lists all projects on projects", () => {
    const result = executeTerminalCommand("projects");
    const joined = result.output.map((l) => l.text).join("\n");
    expect(joined).toContain("entregas-tecnicas");
    expect(joined).toContain("marcenaria-pro");
    expect(joined).toContain("hokage22b");
    expect(joined).toContain("autodocs-ultimate");
  });

  it("returns details for valid project slug and error for unknown slug", () => {
    const valid = executeTerminalCommand("project entregas-tecnicas");
    expect(valid.output.some((l) => l.text.includes("Sistema de Entregas Técnicas"))).toBe(true);

    const invalid = executeTerminalCommand("project nao-existe");
    expect(invalid.output[0]?.tone).toBe("error");
  });

  it("returns theme and navigation actions", () => {
    const themeToggle = executeTerminalCommand("theme");
    expect(themeToggle.action).toEqual({ type: "theme", mode: "toggle" });

    const themeLight = executeTerminalCommand("theme light");
    expect(themeLight.action).toEqual({ type: "theme", mode: "light" });

    const nav = executeTerminalCommand("goto projetos");
    expect(nav.action).toEqual({ type: "navigate", href: "/#projetos" });

    const clear = executeTerminalCommand("clear");
    expect(clear.action).toEqual({ type: "clear" });
  });

  it("handles unknown commands gracefully", () => {
    const result = executeTerminalCommand("sudo rm -rf /");
    expect(result.output[0]?.tone).toBe("error");
    expect(result.output[0]?.text).toContain("help");
  });

  it("provides autocomplete suggestions for commands and project slugs", () => {
    expect(getCommandSuggestions("ab")).toEqual(["about"]);
    expect(getCommandSuggestions("project mar")).toEqual(["project marcenaria-pro"]);
    expect(getCommandSuggestions("goto con")).toEqual(["goto contato"]);
  });
});
