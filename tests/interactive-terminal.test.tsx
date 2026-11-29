import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { InteractiveTerminal } from "@/components/interactive/InteractiveTerminal";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: "dark",
    setTheme: vi.fn(),
  }),
}));

describe("InteractiveTerminal", () => {
  it("executes commands via keyboard and supports ArrowUp history recall", async () => {
    const user = userEvent.setup();
    render(<InteractiveTerminal />);

    const input = screen.getByLabelText("Comando do terminal");
    await user.type(input, "projects{Enter}");

    const log = screen.getByRole("log");
    expect(within(log).getByText(/entregas-tecnicas/i)).toBeInTheDocument();
    expect(within(log).getByText(/marcenaria-pro/i)).toBeInTheDocument();

    await user.keyboard("{ArrowUp}");
    expect(input).toHaveValue("projects");
  });

  it("runs quick-command shortcut buttons", async () => {
    const user = userEvent.setup();
    render(<InteractiveTerminal />);

    await user.click(screen.getByRole("button", { name: "about" }));
    const log = screen.getByRole("log");
    expect(
      within(log).getByText(/Não desenvolvo apenas aplicações/i),
    ).toBeInTheDocument();
  });
});
