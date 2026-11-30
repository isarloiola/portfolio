import type { HokagePassportData, HokageProduct } from "@/types/portfolio";

export const HOKAGE_PASSPORT_API_URL =
  "https://yhzoehwkuxteihsnagcj.supabase.co/functions/v1/public-api/v1/passaportes?u=hokage22b";

export const FALLBACK_HOKAGE_PASSPORT: HokagePassportData = {
  username: "hokage22b",
  handle: "@hokage22b",
  profileUrl: "https://hokage22b.com/pioneiro?u=hokage22b",
  levelName: "Fundador Oficial",
  bio: "Fundador do HOKAGE22B.COM · Educação Web3, ferramentas para pioneiros e comércio seguro na Pi Network.",
  socials: {
    youtubeUrl: "https://www.youtube.com/@justhokage22b",
    twitterUrl: "https://twitter.com/hokage22b",
    instagramUrl: "https://instagram.com/hokage22b",
  },
  products: [
    {
      title: "IA na Prática: O Seu Assistente Pessoal (293 pág.)",
      badge: "Lançamento · 50 Prompts",
      link: "https://hokage22b.com/#produto-ia-na-pratica",
      cta: "Conhecer material",
      imageUrl: "https://hokage22b.com/assets/img/ebook-ia-na-pratica.png",
    },
    {
      title: "E-book Pi para seu Negócio (Edição Comercial)",
      badge: "Manual Comercial",
      link: "https://hokage22b.com/#produtos",
      cta: "Ver material",
      imageUrl: "https://hokage22b.com/assets/img/ebook-pago-negocios.jpg",
    },
    {
      title: "Manual Oficial Pi Network (PDF & EPUB)",
      badge: "100% Gratuito",
      link: "https://hokage22b.com/#comece-aqui",
      cta: "Acessar guia",
      imageUrl: "https://hokage22b.com/assets/img/ebook-cover.png",
    },
  ],
  isLiveFromApi: false,
};

interface RawPassportPayload {
  data?: {
    passport?: {
      username?: string;
      handle?: string;
      profile_url?: string;
      level_name?: string;
      bio?: string;
      socials?: {
        whatsapp_url?: string | null;
        youtube_url?: string | null;
        twitter_url?: string | null;
        instagram_url?: string | null;
      };
      products?: Array<{
        title?: string;
        badge?: string | null;
        link?: string | null;
        cta?: string | null;
        image_url?: string | null;
      }>;
    };
  };
}

function normalizeImageUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || rawUrl.startsWith("data:")) {
    return null;
  }
  if (/^https?:\/\//i.test(rawUrl)) {
    return rawUrl;
  }
  return `https://hokage22b.com/${rawUrl.replace(/^\/+/, "")}`;
}

/**
 * Sanitiza a resposta da API pública do Hokage22B:
 * - Remove links de grupo do WhatsApp (chat.whatsapp.com)
 * - Remove produtos ou mentorias ligados ao grupo da comunidade
 */
export function sanitizeHokagePassport(
  payload: unknown,
): HokagePassportData | null {
  const parsed = payload as RawPassportPayload | null;
  const passport = parsed?.data?.passport;
  if (!passport || typeof passport.username !== "string") {
    return null;
  }

  const rawProducts = Array.isArray(passport.products) ? passport.products : [];
  const filteredProducts: HokageProduct[] = rawProducts
    .filter((item) => {
      const link = item.link?.trim() ?? "";
      return Boolean(item.title) && Boolean(link) && !/chat\.whatsapp\.com/i.test(link);
    })
    .map((item) => ({
      title: item.title!.trim(),
      badge: item.badge?.trim() || null,
      link: item.link!.trim(),
      cta: (item.cta?.replace(/\s*→\s*$/, "").trim()) || "Acessar",
      imageUrl: normalizeImageUrl(item.image_url),
    }));

  const socials = passport.socials ?? {};

  return {
    username: passport.username,
    handle: passport.handle?.trim() || `@${passport.username}`,
    profileUrl:
      passport.profile_url?.trim() || FALLBACK_HOKAGE_PASSPORT.profileUrl,
    levelName: passport.level_name?.trim() || "Fundador Oficial",
    bio: passport.bio?.trim() || FALLBACK_HOKAGE_PASSPORT.bio,
    socials: {
      ...(socials.youtube_url ? { youtubeUrl: socials.youtube_url } : {}),
      ...(socials.twitter_url ? { twitterUrl: socials.twitter_url } : {}),
      ...(socials.instagram_url ? { instagramUrl: socials.instagram_url } : {}),
    },
    products:
      filteredProducts.length > 0
        ? filteredProducts
        : FALLBACK_HOKAGE_PASSPORT.products,
    isLiveFromApi: true,
  };
}

export async function fetchHokagePassport(
  signal?: AbortSignal,
): Promise<HokagePassportData> {
  try {
    const response = await fetch(HOKAGE_PASSPORT_API_URL, {
      ...(signal ? { signal } : {}),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      return FALLBACK_HOKAGE_PASSPORT;
    }
    const json: unknown = await response.json();
    return sanitizeHokagePassport(json) ?? FALLBACK_HOKAGE_PASSPORT;
  } catch {
    return FALLBACK_HOKAGE_PASSPORT;
  }
}
