import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, MessageCircle, Phone, Ruler } from "lucide-react";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import { BRAND, FLAGSHIP_PROJECTS } from "@/data/northx";
import { buildBreadcrumbJsonLd, safeJsonLd, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({ slug: project.id }));
}

function buildProjectMetaTitle(title: string, locality: string): string {
  const suffix = " | North-X";
  const withFullLocality = `${title} (${locality})${suffix}`;
  if (withFullLocality.length <= 60) return withFullLocality;

  const shortLocality = locality.split(",")[0].split("(")[0].trim();
  const withShortLocality = `${title} (${shortLocality})${suffix}`;
  if (withShortLocality.length <= 60) return withShortLocality;

  const baseTitle = `${title}${suffix}`;
  if (baseTitle.length <= 60) return baseTitle;

  const maxBaseLen = 60 - suffix.length - 1;
  const sliced = title.slice(0, maxBaseLen);
  const lastSpace = sliced.lastIndexOf(" ");
  const trimmed = (lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced).trimEnd();
  return `${trimmed}…${suffix}`;
}

function trimProjectDescription(text: string, maxLen = 155): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  let base = (lastSpace >= 124 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\s-]+$/, "");
  const cleaned = base.replace(/,?\s+\b(and|or|with|in|of|for|to|by|featuring)$/i, "");
  if (cleaned.length >= 124) {
    base = cleaned.replace(/[,;:\s-]+$/, "");
  }
  return `${base}.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((p) => p.id === slug);
  if (!project) return {};

  const metaTitle = buildProjectMetaTitle(project.title, project.locality);
  const metaDescription = trimProjectDescription(
    `${project.scope} in ${project.locality} (${project.areaSqFt.toLocaleString(
      "en-IN"
    )} sq.ft., ${project.duration}): ${project.summary}`
  );
  const url = `${SITE_URL}/projects/${project.id}`;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      siteName: BRAND.name,
      type: "article",
      locale: "en_IN",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: `${project.title} in ${project.locality}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hi North-X Exterior and Interior, I saw "${project.title}" (${project.locality}) and want a similar quote.`
  )}`;

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    url: `${SITE_URL}/projects/${project.id}`,
    image: `${SITE_URL}${project.image}`,
    description: project.summary,
    locationCreated: project.locality,
    creator: {
      "@type": "HomeAndConstructionBusiness",
      name: BRAND.name,
      telephone: "+91-70113-92986",
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: project.title, path: `/projects/${project.id}` },
  ]);

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(caseStudyJsonLd) }}
      />
      <Navbar />

      <section className="bg-charcoal pb-16 pt-28 text-offwhite sm:pt-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Projects &amp; Case Studies
          </Link>

          <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-brass uppercase">
            {project.scope} Case Study · {project.locality}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-offwhite/80">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-offwhite/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-brass" />
              {project.locality}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="h-4 w-4 text-brass" />
              {project.areaSqFt.toLocaleString("en-IN")} sq.ft.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-brass" />
              Handover: {project.duration}
            </span>
            <span className="rounded-full border border-brass/40 bg-brass/15 px-3 py-1 font-semibold text-brass">
              {project.budgetHint}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-charcoal/10 shadow-sm sm:h-[420px]">
          <Image
            src={project.image}
            alt={`${project.title} in ${project.locality}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-sm border border-charcoal/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold">Site Challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-sm border border-charcoal/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold">Turnkey Execution</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-sm border border-charcoal/15 bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold">Locked Brands &amp; Materials Used</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.materialsUsed.map((mat) => (
              <li key={mat} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                <span>{mat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-charcoal/15 bg-charcoal p-7 text-offwhite">
          <div>
            <h2 className="font-serif text-2xl font-semibold">
              Planning a Similar Project in Delhi NCR or Gurgaon?
            </h2>
            <p className="mt-1 text-sm text-offwhite/75">
              Book a site measurement or get an itemized with-material BOQ on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Quote
            </a>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite"
            >
              <Phone className="h-4 w-4" />
              Call {BRAND.phoneDisplay}
            </a>
            <Link
              href="/#estimator"
              className="inline-flex items-center gap-2 rounded-full border border-offwhite/25 px-5 py-3 text-xs font-semibold tracking-wider text-offwhite uppercase hover:border-brass hover:text-brass"
            >
              Cost Estimator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <LocationFooter />
      <MobileStickyBar />
    </main>
  );
}
