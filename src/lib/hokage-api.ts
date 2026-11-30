import type {
  HokageConversionData,
  HokageCurrencyCode,
  HokageJourneyTier,
  HokagePassportData,
  HokagePiPriceData,
  HokageProduct,
  HokageWalletValidationData,
} from "@/types/portfolio";

export const HOKAGE_API_BASE =
  "https://yhzoehwkuxteihsnagcj.supabase.co/functions/v1/public-api/v1";

export const HOKAGE_PASSPORT_API_URL = `${HOKAGE_API_BASE}/passaportes?u=hokage22b&include_avatar=false&exclude_socials=whatsapp&exclude_community_links=true`;

export const HOKAGE_OPENAPI_URL = `${HOKAGE_API_BASE}/openapi.json`;

export const HOKAGE_PUBLIC_WALLET =
  "GA5FXF675WIQ47TQJP7X7ZK44ADLTKTKVYECRCVST6V3H5Z2MLB5XPUR";

export function getHokageAvatarUrl(username: string): string {
  const clean = username.trim().replace(/^@+/, "") || "hokage22b";
  return `${HOKAGE_API_BASE}/passaportes/avatar?u=${encodeURIComponent(clean)}`;
}

export function getHokageBadgeUrl(
  username: string,
  theme: "dark" | "light" = "dark",
): string {
  const clean = username.trim().replace(/^@+/, "") || "hokage22b";
  return `${HOKAGE_API_BASE}/badge?u=${encodeURIComponent(clean)}&theme=${theme}`;
}

export const FALLBACK_HOKAGE_PASSPORT: HokagePassportData = {
  username: "hokage22b",
  handle: "@hokage22b",
  profileUrl: "https://hokage22b.com/pioneiro?u=hokage22b",
  journeyTier: "hokage",
  levelName: "Fundador Oficial",
  isPiVerified: true,
  bio: "Fundador do HOKAGE22B.COM · Educação Web3, ferramentas para pioneiros e comércio seguro na Pi Network. Aceitando 100% Pi na Mainnet.",
  avatarUrl: getHokageAvatarUrl("hokage22b"),
  walletAddress: HOKAGE_PUBLIC_WALLET,
  socials: {
    youtubeUrl: "https://www.youtube.com/@justhokage22b",
    twitterUrl: "https://twitter.com/hokage22b",
    instagramUrl: "https://instagram.com/hokage22b",
  },
  products: [
    {
      title: "IA na Prática: O Seu Assistente Pessoal (293 pág.)",
      badge: "Lançamento · 50 Prompts",
      pricePi: "7.50 π",
      priceFiat: "R$ 47,00",
      link: "https://hokage22b.com/#produto-ia-na-pratica",
      cta: "Ver Lançamento",
      imageUrl: "https://hokage22b.com/assets/img/ebook-ia-na-pratica.png",
    },
    {
      title: "E-book Pi para seu Negócio (Edição Comercial)",
      badge: "Manual Comercial",
      pricePi: "3.14 π",
      priceFiat: null,
      link: "https://hokage22b.com/#produtos",
      cta: "Adquirir (3.14 π)",
      imageUrl: "https://hokage22b.com/assets/img/ebook-pago-negocios.jpg",
    },
    {
      title: "Manual Oficial Pi Network (PDF & EPUB)",
      badge: "100% Gratuito",
      pricePi: "Grátis",
      priceFiat: null,
      link: "https://hokage22b.com/#comece-aqui",
      cta: "Baixar Manual",
      imageUrl: "https://hokage22b.com/assets/img/ebook-cover.png",
    },
  ],
  isLiveFromApi: false,
};

interface RawPassportObject {
  username?: string;
  handle?: string;
  profile_url?: string;
  journey_tier?: string;
  level_name?: string;
  is_pi_verified?: boolean;
  bio?: string;
  avatar_url?: string | null;
  avatar_image_url?: string | null;
  wallet_address?: string | null;
  socials?: {
    whatsapp_url?: string | null;
    youtube_url?: string | null;
    twitter_url?: string | null;
    instagram_url?: string | null;
    github_url?: string | null;
    linkedin_url?: string | null;
    website_url?: string | null;
    telegram_url?: string | null;
    tiktok_url?: string | null;
  };
  products?: Array<{
    title?: string;
    badge?: string | null;
    price?: string | null;
    price_pi?: string | null;
    price_fiat?: string | null;
    link?: string | null;
    cta?: string | null;
    image_url?: string | null;
  }>;
}

interface RawPassportPayload {
  ok?: boolean;
  error?: string;
  data?: {
    passport?: RawPassportObject;
  };
}

export interface HokagePassportFetchResult {
  passport: HokagePassportData | null;
  notFound: boolean;
  error: string | null;
  latencyMs: number;
  payloadBytes?: number;
  etag?: string | null;
  rawPreview: unknown;
}

export function formatShortWallet(address: string): string {
  const clean = address.trim();
  if (clean.length <= 14) {
    return clean;
  }
  return `${clean.slice(0, 6)}...${clean.slice(-4)}`;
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

function normalizeAvatarUrl(
  avatarImageUrl: string | null | undefined,
  avatarUrl: string | null | undefined,
): string | null {
  if (avatarImageUrl && /^https?:\/\//i.test(avatarImageUrl)) {
    return avatarImageUrl;
  }
  if (!avatarUrl) {
    return null;
  }
  if (avatarUrl.startsWith("data:image/") || /^https?:\/\//i.test(avatarUrl)) {
    return avatarUrl;
  }
  return `https://hokage22b.com/${avatarUrl.replace(/^\/+/, "")}`;
}

function normalizeTier(tier: string | undefined): HokageJourneyTier {
  if (tier === "hokage" || tier === "construtor" || tier === "pioneiro") {
    return tier;
  }
  return "pioneiro";
}

function normalizeHttpUrl(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : undefined;
}

function sanitizeRawPreview(payload: unknown): unknown {
  const parsed = payload as RawPassportPayload | null;
  if (!parsed?.data?.passport) {
    return payload;
  }
  const p = parsed.data.passport;
  const cleanSocials = p.socials
    ? Object.fromEntries(
        Object.entries(p.socials).filter(([key]) => key !== "whatsapp_url"),
      )
    : undefined;

  const cleanProducts = Array.isArray(p.products)
    ? p.products.filter(
        (item) => !item.link || !/chat\.whatsapp\.com/i.test(item.link),
      )
    : undefined;

  return {
    ...parsed,
    data: {
      ...parsed.data,
      passport: {
        ...p,
        ...(p.avatar_url?.startsWith("data:")
          ? { avatar_url: "[imagem base64]" }
          : {}),
        ...(cleanSocials ? { socials: cleanSocials } : {}),
        ...(cleanProducts ? { products: cleanProducts } : {}),
      },
    },
  };
}

/**
 * Sanitiza a resposta da API pública v1/v2 do Hokage22B.
 */
export function sanitizeHokagePassport(
  payload: unknown,
  meta?: { latencyMs?: number; payloadBytes?: number; etag?: string | null },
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
      pricePi: item.price_pi?.trim() || item.price?.trim() || null,
      priceFiat: item.price_fiat?.trim() || null,
      link: item.link!.trim(),
      cta: item.cta?.replace(/\s*→\s*$/, "").trim() || "Acessar",
      imageUrl: normalizeImageUrl(item.image_url),
    }));

  const socials = passport.socials ?? {};
  const isFounder = passport.username.toLowerCase() === "hokage22b";

  return {
    username: passport.username,
    handle: passport.handle?.trim() || `@${passport.username}`,
    profileUrl:
      passport.profile_url?.trim() ||
      `https://hokage22b.com/pioneiro?u=${encodeURIComponent(passport.username)}`,
    journeyTier: normalizeTier(passport.journey_tier),
    levelName: passport.level_name?.trim() || "Pioneiro Verificado",
    isPiVerified: Boolean(passport.is_pi_verified),
    bio:
      passport.bio?.trim() ||
      "Passaporte digital verificado no ecossistema HOKAGE22B.",
    avatarUrl: normalizeAvatarUrl(passport.avatar_image_url, passport.avatar_url),
    walletAddress: passport.wallet_address?.trim() || null,
    socials: {
      youtubeUrl: normalizeHttpUrl(socials.youtube_url),
      twitterUrl: normalizeHttpUrl(socials.twitter_url),
      instagramUrl: normalizeHttpUrl(socials.instagram_url),
      githubUrl: normalizeHttpUrl(socials.github_url),
      linkedinUrl: normalizeHttpUrl(socials.linkedin_url),
      websiteUrl: normalizeHttpUrl(socials.website_url),
      telegramUrl: normalizeHttpUrl(socials.telegram_url),
      tiktokUrl: normalizeHttpUrl(socials.tiktok_url),
    },
    products:
      filteredProducts.length > 0
        ? filteredProducts
        : isFounder
          ? FALLBACK_HOKAGE_PASSPORT.products
          : [],
    isLiveFromApi: true,
    ...(meta?.latencyMs !== undefined ? { latencyMs: meta.latencyMs } : {}),
    ...(meta?.payloadBytes !== undefined
      ? { payloadBytes: meta.payloadBytes }
      : {}),
    ...(meta?.etag !== undefined ? { etag: meta.etag } : {}),
  };
}

export async function fetchHokagePassportResult(
  username = "hokage22b",
  signal?: AbortSignal,
): Promise<HokagePassportFetchResult> {
  const clean = username.trim().replace(/^@+/, "") || "hokage22b";
  const url = `${HOKAGE_API_BASE}/passaportes?u=${encodeURIComponent(clean)}&include_avatar=false&exclude_socials=whatsapp&exclude_community_links=true`;
  const start = performance.now();

  try {
    const response = await fetch(url, {
      ...(signal ? { signal } : {}),
      headers: {
        Accept: "application/json",
        "X-Hokage-Client": "isar-portfolio",
      },
    });
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    const rawText = await response.text();
    const payloadBytes = rawText.length;
    const etag = response.headers.get("etag");
    const json: unknown = JSON.parse(rawText);

    if (!response.ok || (json as RawPassportPayload | null)?.ok === false) {
      return {
        passport: null,
        notFound: response.status === 404,
        error: `Nenhum Passaporte encontrado para @${clean}.`,
        latencyMs,
        payloadBytes,
        etag,
        rawPreview: json,
      };
    }

    const sanitized = sanitizeHokagePassport(json, {
      latencyMs,
      payloadBytes,
      etag,
    });
    if (!sanitized) {
      return {
        passport: null,
        notFound: true,
        error: `Nenhum Passaporte encontrado para @${clean}.`,
        latencyMs,
        payloadBytes,
        etag,
        rawPreview: json,
      };
    }

    return {
      passport: sanitized,
      notFound: false,
      error: null,
      latencyMs,
      payloadBytes,
      etag,
      rawPreview: sanitizeRawPreview(json),
    };
  } catch {
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    if (clean.toLowerCase() === "hokage22b") {
      return {
        passport: FALLBACK_HOKAGE_PASSPORT,
        notFound: false,
        error: null,
        latencyMs,
        rawPreview: null,
      };
    }
    return {
      passport: null,
      notFound: false,
      error: "Não foi possível consultar a API agora. Tente novamente.",
      latencyMs,
      rawPreview: null,
    };
  }
}

export async function fetchHokagePassport(
  signal?: AbortSignal,
): Promise<HokagePassportData> {
  const result = await fetchHokagePassportResult("hokage22b", signal);
  return result.passport ?? FALLBACK_HOKAGE_PASSPORT;
}

export async function fetchPiPrice(
  currency = "BRL",
  signal?: AbortSignal,
): Promise<HokagePiPriceData | null> {
  const start = performance.now();
  try {
    const response = await fetch(
      `${HOKAGE_API_BASE}/tools/pi-price?currency=${encodeURIComponent(currency)}`,
      {
        ...(signal ? { signal } : {}),
        headers: {
          Accept: "application/json",
          "X-Hokage-Client": "isar-portfolio",
        },
      },
    );
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    const json = (await response.json()) as {
      ok?: boolean;
      data?: {
        currency?: string;
        price?: number;
        price_usd?: number;
        change_24h?: number;
        source?: string;
        updated_at?: string;
      };
    };

    if (!response.ok || !json?.ok || !json.data) {
      return null;
    }

    return {
      currency: json.data.currency ?? currency,
      price: Number(json.data.price ?? 0),
      priceUsd: Number(json.data.price_usd ?? 0),
      change24h: Number(json.data.change_24h ?? 0),
      source: json.data.source ?? "coingecko",
      updatedAt: json.data.updated_at ?? "",
      latencyMs,
      raw: json,
    };
  } catch {
    return null;
  }
}

export async function convertPiCurrency(
  amount: number,
  from: HokageCurrencyCode,
  to: HokageCurrencyCode,
  signal?: AbortSignal,
): Promise<HokageConversionData | null> {
  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }
  const start = performance.now();
  try {
    const response = await fetch(
      `${HOKAGE_API_BASE}/tools/convert?amount=${encodeURIComponent(String(amount))}&from=${from}&to=${to}`,
      {
        ...(signal ? { signal } : {}),
        headers: {
          Accept: "application/json",
          "X-Hokage-Client": "isar-portfolio",
        },
      },
    );
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    const json = (await response.json()) as {
      ok?: boolean;
      data?: {
        amount?: number;
        from?: HokageCurrencyCode;
        to?: HokageCurrencyCode;
        converted_amount?: number;
        rate?: number;
        pi_price_brl?: number;
        pi_price_usd?: number;
        source?: string;
        updated_at?: string;
      };
    };

    if (!response.ok || !json?.ok || !json.data) {
      return null;
    }

    return {
      amount: Number(json.data.amount ?? amount),
      from: json.data.from ?? from,
      to: json.data.to ?? to,
      convertedAmount: Number(json.data.converted_amount ?? 0),
      rate: Number(json.data.rate ?? 0),
      piPriceBrl: Number(json.data.pi_price_brl ?? 0),
      piPriceUsd: Number(json.data.pi_price_usd ?? 0),
      source: json.data.source ?? "coingecko",
      updatedAt: json.data.updated_at ?? "",
      latencyMs,
      raw: json,
    };
  } catch {
    return null;
  }
}

export async function validatePiWallet(
  address: string,
  signal?: AbortSignal,
): Promise<HokageWalletValidationData | null> {
  const clean = address.trim();
  if (!clean) {
    return null;
  }
  const start = performance.now();
  try {
    const response = await fetch(`${HOKAGE_API_BASE}/tools/validate-wallet`, {
      method: "POST",
      ...(signal ? { signal } : {}),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Hokage-Client": "isar-portfolio",
      },
      body: JSON.stringify({ address: clean }),
    });
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
      data?: {
        valid?: boolean;
        is_valid?: boolean;
        is_secret_key?: boolean;
        secret_key_detected?: boolean;
        error_code?: string;
        warning?: string;
        message?: string;
        reason?: string;
      };
    };

    const data = json?.data ?? {};
    const isSecretKey =
      Boolean(data.is_secret_key) ||
      Boolean(data.secret_key_detected) ||
      data.error_code === "SECRET_KEY_DETECTED" ||
      /^S[A-Z2-7]{20,}/i.test(clean);
    const valid = Boolean(data.valid ?? data.is_valid) && !isSecretKey;

    const message =
      data.warning ||
      data.reason ||
      data.message ||
      json.error ||
      (isSecretKey
        ? "Alerta Anti-Golpe: chave secreta (S...) detectada e bloqueada."
        : valid
          ? "Chave pública Pi válida (Base32 + CRC16)."
          : "Formato de carteira Pi inválido.");

    return {
      address: clean,
      valid,
      isSecretKey,
      errorCode: data.error_code,
      message,
      latencyMs,
      raw: json,
    };
  } catch {
    return null;
  }
}
