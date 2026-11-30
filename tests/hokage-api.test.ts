import { describe, expect, it } from "vitest";
import {
  FALLBACK_HOKAGE_PASSPORT,
  sanitizeHokagePassport,
} from "@/lib/hokage-api";

describe("hokage-api sanitization", () => {
  it("strips community WhatsApp group URLs and filters out group-linked products", () => {
    const sanitized = sanitizeHokagePassport({
      data: {
        passport: {
          username: "hokage22b",
          handle: "@hokage22b",
          profile_url: "https://hokage22b.com/pioneiro?u=hokage22b",
          level_name: "Fundador Oficial",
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
    });

    expect(sanitized).not.toBeNull();
    expect(sanitized?.socials).not.toHaveProperty("whatsapp_url");
    expect(sanitized?.socials.instagramUrl).toBe("https://instagram.com/hokage22b");
    expect(sanitized?.products).toHaveLength(1);
    expect(sanitized?.products[0]?.title).toBe("IA na Prática");
    expect(sanitized?.products[0]?.imageUrl).toBe(
      "https://hokage22b.com/assets/img/ebook-ia-na-pratica.png",
    );
  });

  it("keeps fallback passport free of chat.whatsapp.com links", () => {
    const serialized = JSON.stringify(FALLBACK_HOKAGE_PASSPORT);
    expect(serialized).not.toContain("chat.whatsapp.com");
  });
});
