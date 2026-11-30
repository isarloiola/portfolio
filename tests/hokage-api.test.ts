import { afterEach, describe, expect, it, vi } from "vitest";
import {
  FALLBACK_HOKAGE_PASSPORT,
  HOKAGE_PUBLIC_WALLET,
  convertPiCurrency,
  fetchHokagePassportResult,
  formatShortWallet,
  getHokageAvatarUrl,
  getHokageBadgeUrl,
  sanitizeHokagePassport,
  validatePiWallet,
} from "@/lib/hokage-api";

describe("hokage-api v2 client and sanitization", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("preserves avatar_image_url, wallet, prices, tier, and strips community WhatsApp group links", () => {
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
            avatar_url: null,
            avatar_image_url:
              "https://yhzoehwkuxteihsnagcj.supabase.co/functions/v1/public-api/v1/passaportes/avatar?u=hokage22b",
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
                image_url: "https://hokage22b.com/assets/img/ebook-ia-na-pratica.png",
              },
              {
                title: "Consultoria via Grupo",
                badge: "Mentoria",
                link: "https://chat.whatsapp.com/JR6vrB10rCfGYCg3E3BRrE",
                cta: "Agendar →",
                image_url: "https://hokage22b.com/assets/img/ebook-cover.png",
              },
            ],
          },
        },
      },
      { latencyMs: 110, payloadBytes: 1832, etag: 'W/"abc"' },
    );

    expect(sanitized).not.toBeNull();
    expect(sanitized?.avatarUrl).toContain("/v1/passaportes/avatar?u=hokage22b");
    expect(sanitized?.payloadBytes).toBe(1832);
    expect(sanitized?.etag).toBe('W/"abc"');
    expect(sanitized?.socials).not.toHaveProperty("whatsapp_url");
    expect(sanitized?.products).toHaveLength(1);
    expect(sanitized?.products[0]?.pricePi).toBe("7.50 π");
  });

  it("builds avatar/badge URLs and keeps fallback clean", () => {
    expect(getHokageAvatarUrl("@hokage22b")).toContain(
      "/v1/passaportes/avatar?u=hokage22b",
    );
    expect(getHokageBadgeUrl("hokage22b", "light")).toContain(
      "/v1/badge?u=hokage22b&theme=light",
    );
    expect(formatShortWallet(HOKAGE_PUBLIC_WALLET)).toBe("GA5FXF...XPUR");
    expect(JSON.stringify(FALLBACK_HOKAGE_PASSPORT)).not.toContain(
      "chat.whatsapp.com",
    );
  });

  it("uses lean query parameters and handles 404 passport gracefully", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: "Not found" }), {
        status: 404,
      }),
    );

    const missing = await fetchHokagePassportResult("@usuario_inexistente");
    expect(spy).toHaveBeenCalledWith(
      expect.stringContaining(
        "include_avatar=false&exclude_socials=whatsapp&exclude_community_links=true",
      ),
      expect.anything(),
    );
    expect(missing.passport).toBeNull();
    expect(missing.notFound).toBe(true);
  });

  it("converts Pi currency and validates wallet via POST", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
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
              reason: "ALERTA: chave secreta detectada",
            },
          }),
          { status: 200 },
        ),
      );

    const conv = await convertPiCurrency(7.5, "PI", "BRL");
    expect(conv?.convertedAmount).toBe(2.07);

    const validation = await validatePiWallet("SFAKEKEY12345678901234567890");
    expect(fetchSpy).toHaveBeenLastCalledWith(
      expect.stringContaining("/tools/validate-wallet"),
      expect.objectContaining({ method: "POST" }),
    );
    expect(validation?.valid).toBe(false);
    expect(validation?.isSecretKey).toBe(true);
    expect(validation?.errorCode).toBe("SECRET_KEY_DETECTED");
  });
});
