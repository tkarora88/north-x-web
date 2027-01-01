import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import { BRAND } from "@/data/northx";
import { LOCATION_SEO_PAGES, SERVICE_SEO_PAGES } from "@/data/seo-pages";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_SEO_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_SEO_PAGES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      type: "article",
      images: [
        {
          url: "/images/gbp-villa-hpl-facade.jpg",
          width: 1200,
          height: 630,
          alt: `${service.name} — North-X Exterior and Interior`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_SEO_PAGES.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.category,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: BRAND.name,
      telephone: "+91-70113-92986",
      email: BRAND.email,
    },
    areaServed: ["Delhi", "North Delhi", "West Delhi", "Gurgaon", "Noida", "Delhi NCR"],
    description: service.metaDescription,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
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
    { name: service.name, path: `/services/${service.slug}` },
  ]);

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />
      <Navbar />

      <section className="bg-charcoal pb-16 pt-32 text-offwhite sm:pt-36">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brass uppercase">
            {service.category} Service · Delhi NCR · Since 2008
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-offwhite/80">
            {service.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#inquiry-form"
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-5 py-3 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite"
            >
              Request Site Visit &amp; BOQ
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
            <h2 className="font-serif text-2xl font-semibold">Material &amp; Execution Standards</h2>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              {service.materialsAndSpecs.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-charcoal/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold">Scope &amp; Deliverables</h2>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-sm border border-charcoal/15 bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="border-b border-charcoal/10 pb-4 last:border-0 last:pb-0">
                <h3 className="text-sm font-semibold text-charcoal">{faq.q}</h3>
                <p className="mt-1 text-sm text-charcoal/75">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h2 className="font-serif text-2xl font-semibold">
            Areas We Serve for {service.name}
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {LOCATION_SEO_PAGES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal/15 bg-white px-3 py-1.5 text-xs font-medium hover:border-brass-dark"
              >
                <MapPin className="h-3.5 w-3.5 text-brass-dark" />
                {loc.localityName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LocationFooter />
      <MobileStickyBar />
    </main>
  );
}
