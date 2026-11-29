import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/a-propos", changeFrequency: "monthly", priority: 0.8 },
    { path: "/prestations", changeFrequency: "monthly", priority: 0.9 },
    { path: "/equipe", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
    { path: "/mentions-legales", changeFrequency: "monthly", priority: 0.3 },
    { path: "/confidentialite", changeFrequency: "monthly", priority: 0.3 },
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
