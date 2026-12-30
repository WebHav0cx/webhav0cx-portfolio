import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { research } from "@/data/research";
import { siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/experience",
    "/projects",
    "/research",
    ...projects.map((p) => `/projects/${p.slug}`),
    `/research/${research.slug}`,
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
