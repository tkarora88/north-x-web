import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import LocationFooter from "@/components/LocationFooter";
import { BRAND } from "@/data/northx";

export const metadata: Metadata = {
  title: "Privacy Policy | North-X Exterior and Interior",
  description:
    "Review the North-X Exterior and Interior privacy policy explaining how we collect, store, and protect your inquiry details, contact numbers, and site analytics.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      <Navbar />

      <section className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-charcoal/60">
          <Link href="/" className="hover:text-brass-dark">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-charcoal">Privacy Policy</span>
        </div>

        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
          Data Protection &amp; Trust
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-charcoal sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs text-charcoal/60">
          Last Updated: December 2026 · {BRAND.name}
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-charcoal/10 bg-white p-7 text-sm leading-relaxed text-charcoal/80 shadow-sm sm:p-10">
          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              1. Information You Share With Us
            </h2>
            <p className="mt-2">
              When you submit a consultation request, unlock an itemized BOQ in our{" "}
              <Link href="/#estimator" className="font-medium text-brass-dark underline underline-offset-4">
                Cost Estimator
              </Link>
              , or request a callback via our AI Consultant, we collect your name,
              10-digit mobile number, project locality, property size, budget tier, and
              target timeline strictly to prepare your estimate and schedule site visits.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              2. How We Use &amp; Route Lead Information
            </h2>
            <p className="mt-2">
              Your details are used solely by our North Delhi engineering and design team
              to contact you by phone, WhatsApp, or email regarding your project. We never
              sell, rent, or trade your mobile number or address to third-party brokers or
              marketers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              3. Site Analytics &amp; Security
            </h2>
            <p className="mt-2">
              We record lightweight, first-party interaction metrics and optional
              Google Analytics 4 (GA4) telemetry (such as page views, locality hub
              clicks, CTA interactions, and estimator usage) to improve service
              coverage across Delhi NCR. Inquiry records are transmitted over HTTPS
              and restricted to authorized project personnel.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              4. Access, Updates &amp; Deletion Requests
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your inquiry data
              at any time by reaching out via our{" "}
              <Link href="/contact" className="font-medium text-brass-dark underline underline-offset-4">
                Contact Us
              </Link>{" "}
              page, emailing{" "}
              <a href={`mailto:${BRAND.email}`} className="font-medium text-brass-dark underline underline-offset-4">
                {BRAND.email}
              </a>
              , or calling {BRAND.phoneDisplay}.
            </p>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-6 text-xs font-semibold">
            <div className="flex flex-wrap gap-5">
              <Link href="/terms" className="text-brass-dark hover:underline">
                Read Terms &amp; Conditions →
              </Link>
              <Link href="/#projects" className="text-charcoal hover:text-brass-dark">
                Explore Our Projects →
              </Link>
            </div>
            <Link
              href="/contact"
              className="rounded-full bg-charcoal px-5 py-2.5 text-offwhite transition hover:bg-brass hover:text-charcoal"
            >
              Contact Studio
            </Link>
          </div>
        </div>
      </section>

      <LocationFooter />
    </main>
  );
}
