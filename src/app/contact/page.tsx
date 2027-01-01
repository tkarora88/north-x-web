import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import InquiryForm from "@/components/InquiryForm";
import LocationFooter from "@/components/LocationFooter";
import FloatingConcierge from "@/components/FloatingConcierge";
import MobileStickyBar from "@/components/MobileStickyBar";
import { BRAND } from "@/data/northx";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us | North-X Exterior and Interior",
  description:
    "Contact North-X in Priyadarshini Vihar, North Delhi. Call +91 70113 92986, message on WhatsApp, or book your free turnkey site assessment.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | North-X Exterior and Interior",
    description:
      "Contact North-X in Priyadarshini Vihar, North Delhi. Call +91 70113 92986, message on WhatsApp, or book your free turnkey site assessment.",
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/images/gbp-villa-hpl-facade.jpg",
        width: 1200,
        height: 630,
        alt: "North-X Exterior and Interior Studio in Priyadarshini Vihar, Delhi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | North-X Exterior and Interior",
    description:
      "Contact North-X in Priyadarshini Vihar, North Delhi. Call +91 70113 92986 or book a free turnkey site assessment.",
    images: ["/images/gbp-villa-hpl-facade.jpg"],
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    BRAND.whatsappMessage
  )}`;

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <Navbar />

      <section className="bg-charcoal pb-16 pt-28 text-offwhite sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-offwhite/65">
            <Link href="/" className="hover:text-brass">
              Home
            </Link>
            <span>/</span>
            <span className="text-brass">Contact Us</span>
          </div>

          <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-brass uppercase">
                Priyadarshini Vihar · North Delhi Studio
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">
                Contact {BRAND.name}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-offwhite/80 sm:text-base">
                Speak directly with our North Delhi project desk for turnkey home
                construction, exterior facade elevations, or bespoke residential
                interiors across Delhi NCR.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-xs font-semibold tracking-wider text-charcoal uppercase transition hover:bg-offwhite"
                >
                  <Phone className="h-4 w-4" />
                  Call {BRAND.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Studio
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 border-t border-white/15 pt-5 text-xs font-medium text-offwhite/80">
                <Link href="/#projects" className="inline-flex items-center gap-1 hover:text-brass">
                  Our Projects &amp; Portfolio
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/#estimator" className="inline-flex items-center gap-1 hover:text-brass">
                  Turnkey Cost Estimator
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/#materials" className="inline-flex items-center gap-1 hover:text-brass">
                  Material Standards
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur-md">
                <h2 className="font-serif text-2xl font-semibold text-offwhite">
                  Direct Studio Details
                </h2>

                <div className="mt-5 space-y-4 text-sm text-offwhite/85">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-brass uppercase">
                        Mobile &amp; WhatsApp
                      </p>
                      <a href={BRAND.phoneHref} className="text-base font-semibold hover:text-brass">
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-brass uppercase">
                        Project Desk Email
                      </p>
                      <a href={`mailto:${BRAND.email}`} className="hover:text-brass">
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-brass uppercase">
                        Studio Address
                      </p>
                      <p>{BRAND.branchAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-brass uppercase">
                        Visiting Hours
                      </p>
                      <p>{BRAND.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs">
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-brass hover:underline"
                  >
                    Open Google Maps Directions
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InquiryForm />
      <LocationFooter />
      <MobileStickyBar />
      <FloatingConcierge />
    </main>
  );
}
