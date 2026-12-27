import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import { BRAND } from "@/data/northx";
import { GUIDE_SEO_PAGES, LOCATION_SEO_PAGES, SERVICE_SEO_PAGES } from "@/data/seo-pages";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDE_SEO_PAGES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDE_SEO_PAGES.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
      type: "article",
      images: [
        {
          url: "/images/gbp-villa-hpl-facade.jpg",
          width: 1200,
          height: 630,
          alt: `${guide.title} — North-X Guide`,
        },
      ],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDE_SEO_PAGES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const relatedService = SERVICE_SEO_PAGES.find((s) => s.slug === guide.relatedServiceSlug);
  const relatedLocation = LOCATION_SEO_PAGES.find((l) => l.slug === guide.relatedLocationSlug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    image: `${SITE_URL}/images/gbp-villa-hpl-facade.jpg`,
    datePublished: guide.publishedDate,
    dateModified: guide.publishedDate,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    author: {
      "@type": "Person",
      name: "Tarun Kumar",
      jobTitle: "Founder & Principal Designer",
    },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
  };

  const faqJsonLd =
    guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }
      : null;

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      <Navbar />

      <article className="mx-auto max-w-4xl px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
          {guide.category} · {guide.readTime}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
          {guide.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-charcoal/80">{guide.excerpt}</p>

        <div className="mt-10 space-y-6">
          {guide.sections.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-sm border border-charcoal/15 bg-white p-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-charcoal">{sec.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{sec.body}</p>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {guide.faqs.length > 0 && (
          <section className="mt-8 rounded-sm border border-charcoal/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-4">
              {guide.faqs.map((faq) => (
                <div key={faq.q} className="border-b border-charcoal/10 pb-3 last:border-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-charcoal">{faq.q}</h3>
                  <p className="mt-1 text-sm text-charcoal/75">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 rounded-sm bg-charcoal p-7 text-offwhite">
          <h2 className="font-serif text-2xl font-semibold">
            Need Material Samples or a BOQ in Delhi NCR?
          </h2>
          <p className="mt-2 text-sm text-offwhite/75">
            Visit our Priyadarshini Vihar, North Delhi studio or book an on-site measurement with{" "}
            {BRAND.name}.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/#inquiry-form"
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-5 py-2.5 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite"
            >
              Request Free BOQ &amp; Site Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
            {relatedService && (
              <Link
                href={`/services/${relatedService.slug}`}
                className="inline-flex items-center gap-2 rounded-sm border border-offwhite/25 px-4 py-2.5 text-xs font-semibold tracking-wider text-offwhite uppercase hover:border-brass hover:text-brass"
              >
                View {relatedService.name}
              </Link>
            )}
            {relatedLocation && (
              <Link
                href={`/locations/${relatedLocation.slug}`}
                className="inline-flex items-center gap-2 rounded-sm border border-offwhite/25 px-4 py-2.5 text-xs font-semibold tracking-wider text-offwhite uppercase hover:border-brass hover:text-brass"
              >
                <MapPin className="h-3.5 w-3.5 text-brass" />
                {relatedLocation.localityName}
              </Link>
            )}
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm border border-offwhite/25 px-4 py-2.5 text-xs font-semibold tracking-wider text-offwhite uppercase hover:border-brass hover:text-brass"
            >
              <Phone className="h-4 w-4 text-brass" />
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </article>

      <LocationFooter />
      <MobileStickyBar />
    </main>
  );
}
