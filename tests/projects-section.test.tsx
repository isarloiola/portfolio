import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: ReactNode;
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("ProjectsSection", () => {
  it("renders all four projects, runs AutoDocs simulator, filters by category, and opens tech details", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    expect(
      screen.getByRole("heading", {
        name: "AutoDocs Ultimate — Sistema de Entregas Técnicas",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Hokage22B" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "CPD Core" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Orion Vision — EPI Connect" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /simular entrega/i }));
    expect(await screen.findByText("1. Chatbot ou Painel")).toBeInTheDocument();
    expect(screen.getByText("2. PDF ou XML lido")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Landing Page & UI" }));
    expect(
      screen.getByRole("heading", { name: "Orion Vision — EPI Connect" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /acessar site/i }),
    ).toHaveAttribute("href", "https://isarloiola.github.io/cyber-hat");
    await user.click(
      screen.getByRole("button", { name: /ver detalhes técnicos/i }),
    );
    expect(
      screen.getByRole("link", { name: /código no github/i }),
    ).toHaveAttribute("href", "https://github.com/isarloiola/cyber-hat");
    expect(
      screen.queryByRole("heading", { name: "CPD Core" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Sistema em Produção" }));
    await user.click(
      screen.getByRole("button", { name: /ver detalhes técnicos/i }),
    );
    expect(screen.getByText("XML (NF-e)")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /código no github/i }),
    ).toHaveAttribute("href", "https://github.com/isarloiola/autodocs_ultimate");
  });
});
