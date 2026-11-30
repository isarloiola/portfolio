import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { PaletteSwitcher } from "@/components/layout/PaletteSwitcher";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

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

describe("Interactive Experience (Palettes, About Stack Explorer, Services Guided Finder)", () => {
  it("switches executive color palettes cleanly", async () => {
    const user = userEvent.setup();
    render(<PaletteSwitcher />);

    await user.click(screen.getByRole("radio", { name: "Paleta Ocean Steel" }));
    expect(document.documentElement.dataset.palette).toBe("ocean");

    await user.click(screen.getByRole("radio", { name: "Paleta Solar Hokage" }));
    expect(document.documentElement.dataset.palette).toBe("solar");
  });

  it("explores stack technologies and reveals matching real projects in AboutSection", async () => {
    const user = userEvent.setup();
    render(<AboutSection />);

    await user.click(screen.getByRole("button", { name: "Supabase" }));
    expect(screen.getByText("Selecionado: Supabase")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Hokage22B/i })).toHaveAttribute(
      "href",
      "/projetos/hokage22b/",
    );
  });

  it("highlights recommended services when selecting a business challenge", async () => {
    const user = userEvent.setup();
    render(<ServicesSection />);

    await user.click(
      screen.getByRole("tab", { name: "Planilhas e PDFs manuais" }),
    );
    const recommendedBadges = screen.getAllByText("Recomendado");
    expect(recommendedBadges.length).toBe(2);
  });
});
