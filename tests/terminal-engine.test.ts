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

  it("returns profile summary and confirmed stack on about", () => {
    const result = executeTerminalCommand("about");
    const joined = result.output.map((l) => l.text).join("\n");
    expect(joined).toContain("Isar Loiola");
    expect(joined).toContain("Python");
  });

  it("lists the four published projects", () => {
    const result = executeTerminalCommand("projects");
    const joined = result.output.map((l) => l.text).join("\n");
    expect(joined).toContain("autodocs-ultimate");
    expect(joined).toContain("hokage22b");
    expect(joined).toContain("cpd-core");
    expect(joined).toContain("orion-vision");
    expect(joined).not.toContain("entregas-tecnicas");
    expect(joined).not.toContain("marcenaria-pro");
  });

  it("returns details for valid project slug and error for unknown slug", () => {
    const valid = executeTerminalCommand("project autodocs-ultimate");
    expect(
      valid.output.some((l) =>
        l.text.includes("AutoDocs Ultimate — Sistema de Entregas Técnicas"),
      ),
    ).toBe(true);

    const invalid = executeTerminalCommand("project nao-existe");
    expect(invalid.output[0]?.tone).toBe("error");
  });

  it("returns verified contact channels", () => {
    const result = executeTerminalCommand("contact");
    const joined = result.output.map((l) => l.text).join("\n");
    expect(joined).toContain("(21) 98598-7820");
    expect(joined).toContain("contato@hokage22b.com");
  });

  it("returns theme and navigation actions", () => {
    const themeToggle = executeTerminalCommand("theme");
    expect(themeToggle.action).toEqual({ type: "theme", mode: "toggle" });

    const nav = executeTerminalCommand("goto projetos");
    expect(nav.action).toEqual({ type: "navigate", href: "/#projetos" });

    const clear = executeTerminalCommand("clear");
    expect(clear.action).toEqual({ type: "clear" });
  });

  it("provides autocomplete suggestions for commands and active project slugs", () => {
    expect(getCommandSuggestions("ab")).toEqual(["about"]);
    expect(getCommandSuggestions("project auto")).toEqual(["project autodocs-ultimate"]);
    expect(getCommandSuggestions("goto con")).toEqual(["goto contato"]);
  });
});
