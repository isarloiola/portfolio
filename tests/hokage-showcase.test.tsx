import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HokageApiPlayground } from "@/components/interactive/HokageApiPlayground";
import { HokagePassportCard } from "@/components/interactive/HokagePassportCard";
import { HOKAGE_PUBLIC_WALLET } from "@/lib/hokage-api";

describe("Hokage22B Passport & API Playground", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders authentic Hokage Passport with products, prices, wallet copy, and live handle search", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            data: {
              passport: {
                username: "hokage22b",
                handle: "@hokage22b",
                profile_url: "https://hokage22b.com/pioneiro?u=hokage22b",
                journey_tier: "hokage",
                level_name: "Fundador Oficial",
                is_pi_verified: true,
                wallet_address: HOKAGE_PUBLIC_WALLET,
                bio: "Fundador do HOKAGE22B.COM",
                socials: { instagram_url: "https://instagram.com/hokage22b" },
                products: [
                  {
                    title: "IA na Prática: O Seu Assistente Pessoal (293 pág.)",
                    badge: "Lançamento · 50 Prompts",
                    price_pi: "7.50 π",
                    price_fiat: "R$ 47,00",
                    link: "https://hokage22b.com/#produto-ia-na-pratica",
                    cta: "Ver Lançamento →",
                    image_url: "assets/img/ebook-ia-na-pratica.png",
                  },
                ],
              },
            },
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            data: {
              passport: {
                username: "construtor1",
                handle: "@construtor1",
                profile_url: "https://hokage22b.com/pioneiro?u=construtor1",
                journey_tier: "construtor",
                level_name: "Pioneiro Construtor",
                is_pi_verified: true,
                bio: "Perfil carregado ao vivo pela API.",
                socials: {},
                products: [],
              },
            },
          }),
          { status: 200 },
        ),
      );

    render(<HokagePassportCard />);

    expect(screen.getByText("@hokage22b")).toBeInTheDocument();
    expect(screen.getByText("7.50 π")).toBeInTheDocument();
    expect(screen.getByText("R$ 47,00")).toBeInTheDocument();

    await user.click(screen.getByTitle("Copiar chave pública Pi"));
    expect(writeText).toHaveBeenCalledWith(HOKAGE_PUBLIC_WALLET);
    expect(await screen.findByText("Copiada")).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Buscar Passaporte/i);
    await user.clear(searchInput);
    await user.type(searchInput, "construtor1");
    await user.click(screen.getByRole("button", { name: /Puxar Passaporte/i }));

    await waitFor(() => {
      expect(screen.getByText("@construtor1")).toBeInTheDocument();
    });
  });

  it("runs live API endpoint tests and switches copyable integration code tabs", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          data: {
            currency: "BRL",
            price: 0.2755,
            price_usd: 0.0495,
            change_24h: -1.08,
            source: "coingecko",
            updated_at: "2026-11-30T00:00:00Z",
          },
        }),
        { status: 200 },
      ),
    );

    render(<HokageApiPlayground />);

    await user.click(screen.getByRole("tab", { name: "Cotação Pi" }));
    const fetchPriceBtn = await screen.findByRole("button", {
      name: /Consultar cotação agora/i,
    });
    await user.click(fetchPriceBtn);

    await waitFor(() => {
      expect(screen.getByText(/1 π = R\$ 0\.2755/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: "JavaScript (fetch)" }));
    expect(screen.getByText(/await fetch/i)).toBeInTheDocument();
  });
});
