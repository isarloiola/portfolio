import { describe, expect, it } from "vitest";
import { withBasePath } from "@/lib/paths";

describe("withBasePath", () => {
  it("normalizes local asset paths with and without custom base path", () => {
    expect(withBasePath("/images/og-cover.svg", "")).toBe("/images/og-cover.svg");
    expect(withBasePath("icons/icon.svg", "")).toBe("/icons/icon.svg");
    expect(withBasePath("/images/og-cover.svg", "/isar-portfolio")).toBe(
      "/isar-portfolio/images/og-cover.svg",
    );
    expect(withBasePath("images/og-cover.svg", "isar-portfolio/")).toBe(
      "/isar-portfolio/images/og-cover.svg",
    );
  });

  it("leaves external and mailto URLs untouched", () => {
    expect(withBasePath("https://isarloiola.com.br", "/repo")).toBe(
      "https://isarloiola.com.br",
    );
    expect(withBasePath("mailto:teste@exemplo.com", "/repo")).toBe(
      "mailto:teste@exemplo.com",
    );
  });
});
