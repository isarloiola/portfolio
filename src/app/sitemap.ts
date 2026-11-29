import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { BASE_PATH, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const root = BASE_PATH ? `${SITE_URL}${BASE_PATH}` : SITE_URL;
  const lastModified = new Date();

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${root}/projetos/${project.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.8,
  }));

  return [
    {
      url: `${root}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
