import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import { BRAND } from "@/data/northx";

export const metadata: Metadata = {
  title: "Terms & Conditions | North-X Exterior and Interior",
  description:
    "North-X Exterior and Interior terms for turnkey home construction, interior BOQ rates, milestone billing, warranties, and Delhi site visits.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <Navbar />

      <section className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-charcoal/60">
          <Link href="/" className="hover:text-brass-dark">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-charcoal">Terms &amp; Conditions</span>
        </div>

        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
          Legal &amp; Project Governance
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-charcoal sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-xs text-charcoal/60">
          Last Updated: December 2026 · {BRAND.name}
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-charcoal/10 bg-white p-7 text-sm leading-relaxed text-charcoal/80 shadow-sm sm:p-10">
          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              1. Turnkey Estimates &amp; Cost Estimator Disclaimer
            </h2>
            <p className="mt-2">
              Figures displayed by our online{" "}
              <Link href="/#estimator" className="font-medium text-brass-dark underline underline-offset-4">
                Turnkey Cost Estimator
              </Link>{" "}
              are indicative ballpark ranges based on standard North Delhi property areas
              and finish tiers. Final pricing is locked only after physical site measurement,
              structural inspection, and a mutually signed itemized Bill of Quantities (BOQ).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              2. Brand-Locked Material Specifications
            </h2>
            <p className="mt-2">
              All with-material contracts specify approved brands (including UltraTech,
              Tata Tiscon, Century/Greenply BWP, Hettich/Hafele/Blum, Havells/Schneider,
              and Jaquar/Kohler as detailed in our{" "}
              <Link href="/#materials" className="font-medium text-brass-dark underline underline-offset-4">
                Material Standards Matrix
              </Link>
              ). Any substitution requires prior written client approval and proportional
              BOQ adjustment.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              3. Milestone Billing &amp; Project Timelines
            </h2>
            <p className="mt-2">
              Project payments follow stage-wise milestones linked to verified site progress
              (booking &amp; 3D design, civil/MEP rough-in, modular fabrication, facade/finishing,
              and final handover). Handover timelines depend on timely client sign-offs,
              statutory/RWA permissions, and unobstructed site access.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              4. Warranty &amp; Post-Handover Support
            </h2>
            <p className="mt-2">
              Factory-finished BWP modular kitchens and wardrobes carry a 10-year warranty
              against manufacturing defects under normal residential use, while third-party
              appliances, hardware, and sanitary fixtures carry their respective manufacturer
              warranties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              5. Intellectual Property &amp; Governing Law
            </h2>
            <p className="mt-2">
              Architectural drawings, 3D renders, project photography in our{" "}
              <Link href="/#projects" className="font-medium text-brass-dark underline underline-offset-4">
                Projects &amp; Portfolio
              </Link>
              , and site content belong to {BRAND.name}. These terms are governed by the
              laws of India with exclusive jurisdiction of courts in Delhi.
            </p>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-6 text-xs font-semibold">
            <div className="flex flex-wrap gap-5">
              <Link href="/privacy" className="text-brass-dark hover:underline">
                Read Privacy Policy →
              </Link>
              <Link href="/contact" className="text-charcoal hover:text-brass-dark">
                Contact Us ({BRAND.phoneDisplay}) →
              </Link>
            </div>
            <Link
              href="/#inquiry-form"
              className="rounded-full bg-charcoal px-5 py-2.5 text-offwhite transition hover:bg-brass hover:text-charcoal"
            >
              Book Site Visit
            </Link>
          </div>
        </div>
      </section>

      <LocationFooter />
    </main>
  );
}
