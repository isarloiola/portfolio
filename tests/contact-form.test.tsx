import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/interactive/ContactForm";

describe("ContactForm", () => {
  it("shows friendly validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(
      screen.getByRole("button", { name: /continuar para enviar/i }),
    );

    expect(screen.getByText(/Por favor, informe seu nome/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Informe um e-mail válido para retorno/i),
    ).toBeInTheDocument();
  });

  it("prepares 1-click WhatsApp and email send actions without technical jargon", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<ContactForm />);

    await user.type(screen.getByLabelText(/Seu nome/i), "Ana Oliveira");
    await user.type(screen.getByLabelText(/Seu e-mail/i), "ana@empresa.com.br");
    await user.type(
      screen.getByLabelText(/Sua mensagem/i),
      "Preciso de um sistema para organizar os pedidos da minha empresa.",
    );

    await user.click(
      screen.getByRole("button", { name: /continuar para enviar/i }),
    );

    expect(screen.getByText(/Mensagem pronta para enviar!/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/modo estático sem servidor/i),
    ).not.toBeInTheDocument();

    const waLink = screen.getByRole("link", { name: /enviar pelo whatsapp/i });
    expect(waLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/5521985987820?text="),
    );

    const mailLink = screen.getByRole("link", { name: /enviar por e-mail/i });
    expect(mailLink).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:contato@hokage22b.com?subject="),
    );

    await user.click(screen.getByRole("button", { name: /copiar texto/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Texto copiado/i)).toBeInTheDocument();
  });
});
