import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HokageApiPlayground } from "@/components/interactive/HokageApiPlayground";
import { HokagePassportCard } from "@/components/interactive/HokagePassportCard";
import { HOKAGE_PUBLIC_WALLET } from "@/lib/hokage-api";

describe("Hokage22B Passport v2 & API Playground", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders Passport, switches compact/full modes, copies wallet, and searches handles live", async () => {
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
                    image_url: "https://hokage22b.com/assets/img/ebook-ia-na-pratica.png",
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

    await user.click(screen.getByTitle("Copiar chave pública Pi"));
    expect(writeText).toHaveBeenCalledWith(HOKAGE_PUBLIC_WALLET);
    expect(await screen.findByText("Copiada")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Widget v2 (Compacto)" }));
    expect(
      screen.getByText(/Prévia do modo compacto incorporável/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Passaporte Completo" }));

    const searchInput = screen.getByLabelText(/Buscar Passaporte/i);
    await user.clear(searchInput);
    await user.type(searchInput, "construtor1");
    await user.click(screen.getByRole("button", { name: /Puxar Passaporte/i }));

    await waitFor(() => {
      expect(screen.getByText("@construtor1")).toBeInTheDocument();
    });
  });

  it("tests live currency converter, POST wallet validator, SVG badge, and SDK v2 tabs", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            data: {
              amount: 7.5,
              from: "PI",
              to: "BRL",
              converted_amount: 2.07,
              rate: 0.2755,
              pi_price_brl: 0.2755,
              pi_price_usd: 0.0495,
              source: "coingecko",
              updated_at: "2026-11-30T00:00:00Z",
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
              valid: false,
              is_secret_key: true,
              error_code: "SECRET_KEY_DETECTED",
              reason: "Chave secreta bloqueada com segurança.",
            },
          }),
          { status: 200 },
        ),
      );

    render(<HokageApiPlayground />);

    await user.click(screen.getByRole("tab", { name: "Conversor π ↔ R$" }));
    const convertBtn = await screen.findByRole("button", {
      name: /Converter ao vivo/i,
    });
    await user.click(convertBtn);
    await waitFor(() => {
      expect(screen.getByText(/2\.07 BRL/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: "Validador POST" }));
    const simSecretBtn = await screen.findByRole("button", {
      name: /Simular secreta/i,
    });
    await user.click(simSecretBtn);
    await waitFor(() => {
      expect(screen.getByText(/SECRET_KEY_DETECTED/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: "Badge SVG" }));
    expect(
      await screen.findByAltText(/Badge oficial Hokage22B/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "SDK ESM" }));
    expect(screen.getByText(/hokage-sdk\.mjs/i)).toBeInTheDocument();
  });
});
