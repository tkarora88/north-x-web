import type { MetadataRoute } from "next";
import { FLAGSHIP_PROJECTS } from "@/data/northx";
import { GUIDE_SEO_PAGES, LOCATION_SEO_PAGES, SERVICE_SEO_PAGES } from "@/data/seo-pages";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/guides`, lastModified, changeFrequency: "weekly", priority: 0.85 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_SEO_PAGES.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LOCATION_SEO_PAGES.map((l) => ({
    url: `${SITE_URL}/locations/${l.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = FLAGSHIP_PROJECTS.map((p) => ({
    url: `${SITE_URL}/projects/${p.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDE_SEO_PAGES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreRoutes, ...serviceRoutes, ...locationRoutes, ...projectRoutes, ...guideRoutes];
}
