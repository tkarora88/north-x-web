import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import { BRAND } from "@/data/northx";
import { GUIDE_SEO_PAGES } from "@/data/seo-pages";
import { buildBreadcrumbJsonLd, safeJsonLd, SITE_URL } from "@/lib/seo";

const GUIDES_TITLE = "Delhi Interior & Facade Cost Guides | North-X";
const GUIDES_DESCRIPTION =
  "2026 cost guides and material comparisons for 3BHK interiors, builder floors, ACP/HPL/WPC exterior facades, and turnkey contracts in North & West Delhi.";

export const metadata: Metadata = {
  title: GUIDES_TITLE,
  description: GUIDES_DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: GUIDES_TITLE,
    description: GUIDES_DESCRIPTION,
    url: `${SITE_URL}/guides`,
    siteName: BRAND.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/gbp-villa-hpl-facade.jpg",
        width: 1200,
        height: 630,
        alt: "Delhi Interior & Facade Cost Guides — North-X Exterior and Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: GUIDES_TITLE,
    description: GUIDES_DESCRIPTION,
    images: ["/images/gbp-villa-hpl-facade.jpg"],
  },
};

export default function GuidesIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Planning & Cost Guides", path: "/guides" },
  ]);

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <Navbar />

      <section className="bg-charcoal pb-16 pt-32 text-offwhite sm:pt-36">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-brass uppercase">
            <BookOpen className="h-4 w-4" />
            North-X Planning &amp; Cost Guides
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
            Delhi Home Interior &amp; Exterior Cost Guides (2026)
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-offwhite/80">
            Transparent per-sq.ft. rate breakdowns, facade material comparisons, and
            turnkey BOQ checklists written for North &amp; West Delhi homeowners and
            builders.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {GUIDE_SEO_PAGES.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-sm border border-charcoal/15 bg-white p-7 shadow-sm transition hover:border-brass"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-brass-dark">
                  <span>{guide.category}</span>
                  <span className="text-charcoal/55">{guide.readTime}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-charcoal">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {guide.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-charcoal/10 pt-4">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal uppercase hover:text-brass-dark"
                >
                  Read Full Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <LocationFooter />
      <MobileStickyBar />
    </main>
  );
}
