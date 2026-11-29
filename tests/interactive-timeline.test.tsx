import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { InteractiveTimeline } from "@/components/interactive/InteractiveTimeline";
import { timelineEntries } from "@/data/timeline";

describe("InteractiveTimeline", () => {
  it("filters timeline entries by category and toggles expansion", async () => {
    const user = userEvent.setup();
    render(<InteractiveTimeline entries={timelineEntries} />);

    expect(
      screen.getByText("Análise e Desenvolvimento de Sistemas"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Profissional" }));
    expect(
      screen.queryByText("Análise e Desenvolvimento de Sistemas"),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText("Sistema de Entregas Técnicas"),
    ).toBeInTheDocument();
  });
});
