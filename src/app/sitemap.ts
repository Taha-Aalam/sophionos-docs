import type { MetadataRoute } from "next";
import { ALL_ROUTES, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-26");
  return ALL_ROUTES.map((route) => ({
    url: route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority:
      route === "/" ? 1 : route.startsWith("/mcp") ? 0.8 : 0.7,
  }));
}
