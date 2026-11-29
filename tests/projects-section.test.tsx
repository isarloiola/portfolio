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
  it("renders all four initial projects and filters by category", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    expect(
      screen.getByRole("heading", { name: "Sistema de Entregas Técnicas" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Marcenaria Pro" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Hokage22b" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AutoDocs Ultimate" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Ecossistema Web3" }));
    expect(
      screen.getByRole("heading", { name: "Hokage22b" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Marcenaria Pro" }),
    ).not.toBeInTheDocument();
  });
});
