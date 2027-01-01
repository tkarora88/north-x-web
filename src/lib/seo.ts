const FALLBACK_SITE_URL = "https://www.northxinteriors.in";

/**
 * Normalizes the configured site URL so apex northxinteriors.in resolves to the
 * canonical https://www.northxinteriors.in origin without 308 redirects.
 */
export function getSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL).trim();
  const normalized = raw.replace(/\/+$/, "");
  if (normalized === "https://northxinteriors.in" || normalized === "http://northxinteriors.in") {
    return FALLBACK_SITE_URL;
  }
  return normalized;
}

export const SITE_URL = getSiteUrl();

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Builds schema.org BreadcrumbList JSON-LD for inner service, location, project, and guide pages.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}
