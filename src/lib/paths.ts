import { BASE_PATH } from "@/lib/site-config";

/**
 * Resolve caminhos públicos respeitando NEXT_PUBLIC_BASE_PATH quando publicado
 * em subcaminho do GitHub Pages.
 */
export function withBasePath(path: string, customBasePath?: string): string {
  if (/^(https?:|mailto:|tel:|data:)/i.test(path)) {
    return path;
  }

  const base =
    customBasePath !== undefined
      ? customBasePath && customBasePath !== "/"
        ? `/${customBasePath.replace(/^\/+|\/+$/g, "")}`
        : ""
      : BASE_PATH;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}
