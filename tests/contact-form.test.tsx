import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/interactive/ContactForm";

describe("ContactForm", () => {
  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(
      screen.getByRole("button", { name: /validar e estruturar contato/i }),
    );

    expect(
      screen.getByText(/Informe seu nome \(mínimo de 2 caracteres\)/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Informe um endereço de e-mail válido/i),
    ).toBeInTheDocument();
  });

  it("generates an honest static validated brief and copies to clipboard", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<ContactForm />);

    await user.type(screen.getByLabelText(/Nome/i), "Ana Oliveira");
    await user.type(screen.getByLabelText(/E-mail/i), "ana@empresa.com.br");
    await user.type(
      screen.getByLabelText(/Mensagem \/ Escopo/i),
      "Gostaríamos de conversar sobre um sistema interno para nossa equipe.",
    );

    await user.click(
      screen.getByRole("button", { name: /validar e estruturar contato/i }),
    );

    expect(
      screen.getByText(/Briefing validado \(modo estático sem servidor\)/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /copiar briefing/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Briefing copiado/i)).toBeInTheDocument();
  });
});
