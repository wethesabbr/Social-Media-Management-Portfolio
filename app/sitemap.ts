import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/graphics", ...projects.map((project) => `/projects/${project.slug}`)];
  return paths.map((path) => ({ url: new URL(path, getSiteUrl()).toString() }));
}
