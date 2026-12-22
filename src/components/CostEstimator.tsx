"use client";

import { useState } from "react";
import { ArrowRight, Calculator, CheckCircle2, MessageCircle } from "lucide-react";
import {
  BRAND,
  buildWhatsAppLeadUrl,
  FinishTierKey,
  PROPERTY_AREAS,
  PropertySizeKey,
  SCOPE_RATES_PER_SQFT,
  ScopeKey,
} from "@/data/northx";
import { trackConversionClick, trackEvent } from "@/lib/analyticsClient";

const SIZES: PropertySizeKey[] = ["2BHK", "3BHK", "4BHK", "Builder Floor", "Villa"];
const TIERS: FinishTierKey[] = ["Essential", "Premium", "Luxury"];
const SCOPES: ScopeKey[] = ["Interior", "Exterior", "Full Turnkey"];

function formatLakhs(amount: number): string {
  const lakhs = amount / 100000;
  return `₹${lakhs.toFixed(1)}L`;
}

export default function CostEstimator() {
  const [size, setSize] = useState<PropertySizeKey>("3BHK");
  const [tier, setTier] = useState<FinishTierKey>("Premium");
  const [scope, setScope] = useState<ScopeKey>("Interior");

  const [showBoqForm, setShowBoqForm] = useState(false);
  const [clientName, setClientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [locality, setLocality] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const area = PROPERTY_AREAS[size].sqFt;
  const rate = SCOPE_RATES_PER_SQFT[scope][tier];
  const baseTotal = area * rate;
  const lowEstimate = Math.round(baseTotal * 0.92);
  const highEstimate = Math.round(baseTotal * 1.08);

  const handleSelectChange = (action: () => void) => {
    action();
    trackEvent("estimator_calc");
  };

  async function handleBoqSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadSource: "Calculator",
          clientName,
          phoneNumber,
          projectLocality: locality,
          inquiryType: `${scope} (${tier} Tier)`,
          propertySize: size,
          budgetTier: `${formatLakhs(lowEstimate)} – ${formatLakhs(highEstimate)}`,
          timelineToStart: "Immediate BOQ Review",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details.");
      } else {
        setSubmitted(true);
        trackEvent("lead_submitted", { locality });
      }
    } catch {
      setError("Network error. Please call or WhatsApp us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="estimator" className="bg-charcoal py-16 text-offwhite sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-brass uppercase">
              <Calculator className="h-4 w-4" />
              Interactive Turnkey Cost Estimator
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Instant With-Material Ballpark Calculator
            </h2>
            <p className="mt-2 text-sm text-offwhite/70">
              Select your property configuration, scope, and finish specification
              to preview realistic Delhi NCR &amp; Gurgaon turnkey costs before
              sharing your number.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <p className="mb-2.5 text-xs font-semibold tracking-wider text-offwhite/75 uppercase">
                  1. Property Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSelectChange(() => setSize(item))}
                      className={`glass-btn rounded-full border px-4 py-2 text-xs font-medium ${
                        size === item
                          ? "border-[#F2D59B]/60 bg-brass/90 text-charcoal font-semibold"
                          : "border-white/25 bg-white/10 text-offwhite/90 hover:border-brass/70 hover:bg-white/20"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold tracking-wider text-offwhite/75 uppercase">
                  2. Execution Scope
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {SCOPES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSelectChange(() => setScope(item))}
                      className={`glass-btn rounded-full border px-3 py-2.5 text-xs font-medium ${
                        scope === item
                          ? "border-[#F2D59B]/60 bg-brass/90 text-charcoal font-semibold"
                          : "border-white/25 bg-white/10 text-offwhite/90 hover:border-brass/70 hover:bg-white/20"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold tracking-wider text-offwhite/75 uppercase">
                  3. Material &amp; Finish Tier
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {TIERS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSelectChange(() => setTier(item))}
                      className={`glass-btn rounded-full border px-3 py-2.5 text-xs font-medium ${
                        tier === item
                          ? "border-[#F2D59B]/60 bg-brass/90 text-charcoal font-semibold"
                          : "border-white/25 bg-white/10 text-offwhite/90 hover:border-brass/70 hover:bg-white/20"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-brass/35 bg-white/[0.04] p-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-brass uppercase">
                Estimated With-Material Range
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold tabular-nums text-offwhite sm:text-5xl">
                  {formatLakhs(lowEstimate)} – {formatLakhs(highEstimate)}
                </span>
              </div>
              <p className="mt-2 text-xs tabular-nums text-offwhite/65">
                Based on {PROPERTY_AREAS[size].label} · ₹
                {rate.toLocaleString("en-IN")}/sq.ft. indicative {tier}{" "}
                specification.
              </p>

              <div className="mt-5 space-y-2 border-t border-offwhite/10 pt-4 text-xs text-offwhite/80">
                <p>• Locked brand specification (Century/Greenply, Hettich, Jaquar)</p>
                <p>• Includes architectural 3D views &amp; site engineer supervision</p>
                <p>• Milestone-linked billing with zero hidden contractor markups</p>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-sm border border-brass/50 bg-brass/10 p-4 text-xs text-offwhite">
                  <div className="flex items-center gap-2 font-semibold text-brass">
                    <CheckCircle2 className="h-4 w-4" />
                    BOQ Request Logged
                  </div>
                  <p className="mt-1 text-offwhite/80">
                    Thank you, {clientName}. Our senior estimator will send
                    your itemized BOQ on WhatsApp shortly.
                  </p>
                  <a
                    href={buildWhatsAppLeadUrl({
                      source: "Cost Estimator BOQ",
                      name: clientName,
                      phone: phoneNumber,
                      locality,
                      scope: `${scope} (${tier} Tier)`,
                      size,
                      budget: `${formatLakhs(lowEstimate)} – ${formatLakhs(highEstimate)}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionClick("whatsapp")}
                    className="glass-btn mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-600/85 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send BOQ Request on WhatsApp Now
                  </a>
                </div>
              ) : !showBoqForm ? (
                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      trackConversionClick("quote");
                      setShowBoqForm(true);
                    }}
                    className="glass-btn flex w-full items-center justify-center gap-2 rounded-full border border-[#F2D59B]/60 bg-brass/90 px-5 py-3.5 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite/95"
                  >
                    Book Site Visit for This Range
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                      `Hi North-X Exterior and Interior, I checked the estimator for ${size} (${scope}, ${tier} Tier: ${formatLakhs(
                        lowEstimate
                      )} – ${formatLakhs(highEstimate)}). Please share an itemized BOQ.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionClick("whatsapp")}
                    className="glass-btn flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-600/80 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Get Quote on WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleBoqSubmit} className="mt-6 space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name *"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full rounded-sm border border-offwhite/20 bg-charcoal px-3.5 py-2.5 text-xs text-offwhite placeholder:text-offwhite/45 focus:border-brass focus:outline-none"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                    placeholder="10-Digit Mobile Number *"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full rounded-lg border border-offwhite/20 bg-charcoal px-3.5 py-2.5 text-xs text-offwhite placeholder:text-offwhite/45 focus:border-brass focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Locality / City (e.g., Model Town, Gurgaon) *"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full rounded-lg border border-offwhite/20 bg-charcoal px-3.5 py-2.5 text-xs text-offwhite placeholder:text-offwhite/45 focus:border-brass focus:outline-none"
                  />
                  {error && <p className="text-xs text-red-400">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="glass-btn w-full rounded-full border border-[#F2D59B]/60 bg-brass/90 px-5 py-3 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite disabled:opacity-60"
                  >
                    {submitting ? "Sending BOQ..." : "Send My Detailed BOQ"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
