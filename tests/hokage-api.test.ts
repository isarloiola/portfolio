import { afterEach, describe, expect, it, vi } from "vitest";
import {
  FALLBACK_HOKAGE_PASSPORT,
  HOKAGE_PUBLIC_WALLET,
  fetchHokagePassportResult,
  fetchPiPrice,
  formatShortWallet,
  sanitizeHokagePassport,
  validatePiWallet,
} from "@/lib/hokage-api";

describe("hokage-api client and sanitization", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("preserves wallet, prices, tier, and strips community WhatsApp group links", () => {
    const sanitized = sanitizeHokagePassport(
      {
        data: {
          passport: {
            username: "hokage22b",
            handle: "@hokage22b",
            profile_url: "https://hokage22b.com/pioneiro?u=hokage22b",
            journey_tier: "hokage",
            level_name: "Fundador Oficial",
            is_pi_verified: true,
            wallet_address: HOKAGE_PUBLIC_WALLET,
            bio: "Educação Web3 e ferramentas.",
            socials: {
              whatsapp_url: "https://chat.whatsapp.com/JR6vrB10rCfGYCg3E3BRrE",
              instagram_url: "https://instagram.com/hokage22b",
              youtube_url: "https://www.youtube.com/@justhokage22b",
              twitter_url: "https://twitter.com/hokage22b",
            },
            products: [
              {
                title: "IA na Prática",
                badge: "Lançamento",
                price_pi: "7.50 π",
                price_fiat: "R$ 47,00",
                link: "https://hokage22b.com/#produto-ia-na-pratica",
                cta: "Ver Lançamento →",
                image_url: "assets/img/ebook-ia-na-pratica.png",
              },
              {
                title: "Consultoria via Grupo",
                badge: "Mentoria",
                link: "https://chat.whatsapp.com/JR6vrB10rCfGYCg3E3BRrE",
                cta: "Agendar →",
                image_url: "assets/img/ebook-cover.png",
              },
            ],
          },
        },
      },
      120,
    );

    expect(sanitized).not.toBeNull();
    expect(sanitized?.journeyTier).toBe("hokage");
    expect(sanitized?.isPiVerified).toBe(true);
    expect(sanitized?.walletAddress).toBe(HOKAGE_PUBLIC_WALLET);
    expect(sanitized?.latencyMs).toBe(120);
    expect(sanitized?.socials).not.toHaveProperty("whatsapp_url");
    expect(sanitized?.socials.instagramUrl).toBe("https://instagram.com/hokage22b");
    expect(sanitized?.products).toHaveLength(1);
    expect(sanitized?.products[0]?.pricePi).toBe("7.50 π");
    expect(sanitized?.products[0]?.priceFiat).toBe("R$ 47,00");
    expect(sanitized?.products[0]?.imageUrl).toBe(
      "https://hokage22b.com/assets/img/ebook-ia-na-pratica.png",
    );
  });

  it("formats Pi wallet addresses compactly and keeps fallback free of chat.whatsapp.com", () => {
    expect(formatShortWallet(HOKAGE_PUBLIC_WALLET)).toBe("GA5FXF...XPUR");
    expect(JSON.stringify(FALLBACK_HOKAGE_PASSPORT)).not.toContain(
      "chat.whatsapp.com",
    );
  });

  it("fetches passport by username and handles not-found gracefully", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: "Not found" }), {
        status: 404,
      }),
    );

    const missing = await fetchHokagePassportResult("@usuario_inexistente");
    expect(missing.passport).toBeNull();
    expect(missing.notFound).toBe(true);
    expect(missing.error).toContain("@usuario_inexistente");
  });

  it("fetches Pi price and validates Pi wallets", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            data: {
              currency: "BRL",
              price: 0.28,
              price_usd: 0.05,
              change_24h: -1.1,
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
              warning: "Chave secreta bloqueada",
            },
          }),
          { status: 200 },
        ),
      );

    const price = await fetchPiPrice("BRL");
    expect(price?.price).toBe(0.28);

    const validation = await validatePiWallet("SFAKEKEY12345678901234567890");
    expect(validation?.valid).toBe(false);
    expect(validation?.isSecretKey).toBe(true);
  });
});
