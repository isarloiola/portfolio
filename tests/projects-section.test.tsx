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
  it("renders all four real projects, filters by category, and toggles technical details", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    expect(
      screen.getByRole("heading", { name: "Sistema de Entregas Técnicas" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AutoDocs Ultimate" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Hokage22B" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "CPD Core" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Marcenaria Pro" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Automação" }));
    expect(
      screen.getByRole("heading", { name: "AutoDocs Ultimate" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "CPD Core" }),
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /ver detalhes técnicos/i }),
    );
    expect(screen.getByText("pdfplumber")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /código no github/i }),
    ).toHaveAttribute("href", "https://github.com/isarloiola/autodocs_ultimate");
  });
});
