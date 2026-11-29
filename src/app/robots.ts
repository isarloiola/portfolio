import type { MetadataRoute } from "next";
import { BASE_PATH, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const prefix = BASE_PATH ? `${SITE_URL}${BASE_PATH}` : SITE_URL;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${prefix}/sitemap.xml`,
  };
}
