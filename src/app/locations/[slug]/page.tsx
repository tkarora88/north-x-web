import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import { BRAND } from "@/data/northx";
import { LOCATION_SEO_PAGES, SERVICE_SEO_PAGES } from "@/data/seo-pages";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return LOCATION_SEO_PAGES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = LOCATION_SEO_PAGES.find((l) => l.slug === slug);
  if (!loc) return {};
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: `/locations/${loc.slug}`,
      type: "website",
      images: [
        {
          url: "/images/gbp-villa-hpl-facade.jpg",
          width: 1200,
          height: 630,
          alt: `${loc.localityName} Interior & Exterior Studio — North-X`,
        },
      ],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = LOCATION_SEO_PAGES.find((l) => l.slug === slug);
  if (!loc) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: loc.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: loc.localityName, path: `/locations/${loc.slug}` },
  ]);

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />
      <Navbar />

      <section className="bg-charcoal pb-16 pt-32 text-offwhite sm:pt-36">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brass uppercase">
            {loc.regionLabel} · North-X Exterior and Interior
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
            {loc.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-offwhite/80">
            {loc.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#inquiry-form"
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-5 py-3 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite"
            >
              Book Free Site Assessment in {loc.localityName}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm border border-offwhite/25 px-5 py-3 text-xs font-semibold tracking-wider text-offwhite uppercase hover:border-brass hover:text-brass"
            >
              <Phone className="h-4 w-4 text-brass" />
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-sm border border-charcoal/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold">
              Popular Services in {loc.localityName}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              {loc.popularServices.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-charcoal/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold">Nearby Areas Covered</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {loc.nearbyClusters.map((c) => (
                <span
                  key={c}
                  className="rounded-sm border border-charcoal/15 bg-offwhite px-3 py-1 text-xs font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs text-charcoal/65">
              Office Studio: {BRAND.branchAddress} ({BRAND.hours})
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-sm border border-charcoal/15 bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold">
            {loc.localityName} Site Context &amp; Execution Checklist
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-brass-dark uppercase">
                Property Profile
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                {loc.localContext.propertyProfile}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-brass-dark uppercase">
                Typical Project Scope
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                {loc.localContext.typicalScope}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-brass-dark uppercase">
                Studio &amp; Supervision Access
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                {loc.localContext.studioAccess}
              </p>
            </div>
          </div>
          <div className="mt-6 border-t border-charcoal/10 pt-5">
            <h3 className="text-xs font-semibold tracking-wider text-brass-dark uppercase">
              On-Site Technical Checklist for {loc.localityName}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-charcoal/80">
              {loc.localContext.localChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-sm border border-charcoal/15 bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold">Explore All Interior &amp; Exterior Services</h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {SERVICE_SEO_PAGES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="flex items-center justify-between rounded-sm border border-charcoal/15 px-3.5 py-2.5 text-xs font-semibold hover:border-brass-dark"
              >
                <span>{srv.name}</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass-dark" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-sm border border-charcoal/15 bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold">FAQs — {loc.localityName}</h2>
          <div className="mt-4 space-y-3">
            {loc.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-sm font-semibold">{faq.q}</h3>
                <p className="mt-1 text-sm text-charcoal/75">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LocationFooter />
      <MobileStickyBar />
    </main>
  );
}
