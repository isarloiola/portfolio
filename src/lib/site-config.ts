const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://isarloiola.com.br";

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

export const BASE_PATH =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";
