"use client";

import { useState } from "react";
import { ArrowRight, Calculator, CheckCircle2, MessageCircle } from "lucide-react";
import {
  BRAND,
  buildWhatsAppLeadUrl,
  ESTIMATOR_SIZE_OPTIONS,
  FinishTierKey,
  PropertySizeKey,
  SCOPE_RATE_RANGES,
  ScopeKey,
} from "@/data/northx";
import { trackConversionClick, trackEvent } from "@/lib/analyticsClient";

const TIERS: FinishTierKey[] = ["Essential", "Premium", "Luxury"];
const SCOPES: ScopeKey[] = ["Exterior", "Interior", "Full Turnkey"];

function formatLakhs(amount: number): string {
  const lakhs = amount / 100000;
  const rounded = Math.round(lakhs * 100) / 100;
  return Number.isInteger(rounded * 10) ? `₹${rounded.toFixed(1)}L` : `₹${rounded.toFixed(2)}L`;
}

function normalizeIndianMobile(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export default function CostEstimator() {
  const [scope, setScope] = useState<ScopeKey>("Exterior");
  const [size, setSize] = useState<PropertySizeKey>("Small Facade");
  const [tier, setTier] = useState<FinishTierKey>("Essential");

  const [showBoqForm, setShowBoqForm] = useState(false);
  const [waPhone, setWaPhone] = useState("");
  const [waSavedUrl, setWaSavedUrl] = useState<string | null>(null);
  const [waError, setWaError] = useState("");
  const [waSending, setWaSending] = useState(false);
  const [clientName, setClientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [locality, setLocality] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const sizeOptions = ESTIMATOR_SIZE_OPTIONS[scope];
  const activeOption = sizeOptions.find((opt) => opt.key === size) ?? sizeOptions[0];
  const area = activeOption.sqFt;
  const [minRate, maxRate] = SCOPE_RATE_RANGES[scope][tier];
  const lowEstimate = Math.round(area * minRate);
  const highEstimate = Math.round(area * maxRate);
  const rateRangeText = `₹${minRate.toLocaleString("en-IN")}–₹${maxRate.toLocaleString("en-IN")}/sq.ft.`;

  const handleScopeChange = (nextScope: ScopeKey) => {
    setScope(nextScope);
    const nextOptions = ESTIMATOR_SIZE_OPTIONS[nextScope];
    if (!nextOptions.some((opt) => opt.key === size)) {
      setSize(nextOptions[0].key);
    }
    setWaSavedUrl(null);
    trackEvent("estimator_calc");
  };

  const handleSelectChange = (action: () => void) => {
    action();
    setWaSavedUrl(null);
    trackEvent("estimator_calc");
  };

  async function handleQuickWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    setWaError("");
    const digits = normalizeIndianMobile(waPhone);
    if (!digits) {
      setWaError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setWaSending(true);
    try {
      const res = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadSource: "WhatsApp Estimator",
          clientName: "Website Visitor",
          phoneNumber: digits,
          projectLocality: "Delhi NCR",
          inquiryType: `${scope} (${tier} Tier)`,
          propertySize: activeOption.key,
          budgetTier: `${formatLakhs(lowEstimate)} – ${formatLakhs(highEstimate)} (Approx.)`,
          timelineToStart: "Instant WhatsApp Estimate",
          website: honeypot,
        }),
      });
      const isJson = res.headers.get("content-type")?.includes("application/json");
      const data = isJson ? await res.json() : {};
      if (!res.ok) {
        setWaError(data.error || "Could not save your request. Please call us directly.");
        return;
      }
      const waMsg = `Hi Tarun ji (North-X), I checked the approx. estimator for ${activeOption.buttonLabel} (${scope}, ${tier}: ${formatLakhs(lowEstimate)} – ${formatLakhs(highEstimate)} approx. @ ${rateRangeText}). My WhatsApp: +91 ${digits}. Please share an exact breakdown.`;
      const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
      setWaSavedUrl(url);
      trackConversionClick("whatsapp");
      trackEvent("lead_submitted", { locality: "Estimator WhatsApp" });
    } catch {
      setWaError("Network error — please call or WhatsApp +91 70113 92986 directly.");
    } finally {
      setWaSending(false);
    }
  }

  async function handleBoqSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const digits = normalizeIndianMobile(phoneNumber);
    if (!digits) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setSubmitting(true);

    try {
      const res = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadSource: "Calculator",
          clientName: clientName.trim(),
          phoneNumber: digits,
          projectLocality: locality.trim(),
          inquiryType: `${scope} (${tier} Tier)`,
          propertySize: activeOption.key,
          budgetTier: `${formatLakhs(lowEstimate)} – ${formatLakhs(highEstimate)} (Approx.)`,
          timelineToStart: "Immediate BOQ Review",
          website: honeypot,
        }),
      });
      const isJson = res.headers.get("content-type")?.includes("application/json");
      const data = isJson ? await res.json() : {};
      if (!res.ok) {
        setError(data.error || "Please check your details.");
      } else {
        setSubmitted(true);
        trackEvent("lead_submitted", { locality: locality.trim() });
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
              Select your execution scope, property or facade size, and finish
              specification to preview realistic Delhi NCR, Noida &amp; Gurgaon
              with-material costs before sharing your number.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <p className="mb-2.5 text-xs font-semibold tracking-wider text-offwhite/75 uppercase">
                  1. Execution Scope
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {SCOPES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleScopeChange(item)}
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
                  {scope === "Exterior" ? "2. Facade / Elevation Area" : "2. Property Size"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleSelectChange(() => setSize(item.key))}
                      className={`glass-btn rounded-full border px-4 py-2 text-xs font-medium ${
                        activeOption.key === item.key
                          ? "border-[#F2D59B]/60 bg-brass/90 text-charcoal font-semibold"
                          : "border-white/25 bg-white/10 text-offwhite/90 hover:border-brass/70 hover:bg-white/20"
                      }`}
                    >
                      {item.buttonLabel}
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
                Approx. With-Material Estimate
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span className="font-serif text-4xl font-semibold tabular-nums text-offwhite sm:text-5xl">
                  {formatLakhs(lowEstimate)} – {formatLakhs(highEstimate)}
                </span>
                <span className="rounded-full border border-brass/45 bg-brass/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-brass uppercase">
                  Approx.
                </span>
              </div>
              <p className="mt-2 text-xs tabular-nums text-offwhite/65">
                Based on {activeOption.label} · {rateRangeText} approx. {tier}{" "}
                specification.
              </p>
              <p className="mt-1.5 text-[11px] text-brass/90">
                {scope === "Exterior"
                  ? "Approx. rate only (not a fixed price). Final quote depends on site measurement, MS sub-frame & HPL/ACP/WPC louver selection."
                  : "Approx. estimate only (not a fixed price). Projects start from ₹2.0L (avg. upgrades ₹2L – ₹5L); select 2BHK–Villa for full homes."}
              </p>

              <div className="mt-5 space-y-2 border-t border-offwhite/10 pt-4 text-xs text-offwhite/80">
                <p>• Rate &amp; material brands pehle se likhkar — zero hidden charges</p>
                <p>• Direct supervision by Founder Tarun Kumar &amp; in-house team</p>
                <p>• Kaam ke stage ke hisaab se payment (step-by-step billing)</p>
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
                      size: activeOption.buttonLabel,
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
                <div className="mt-6 space-y-3">
                  <form
                    onSubmit={handleQuickWhatsApp}
                    className="rounded-xl border border-emerald-400/35 bg-emerald-950/35 p-3.5 space-y-2.5"
                  >
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <label
                      htmlFor="estimator-wa-phone"
                      className="block text-[11px] font-semibold tracking-wider text-emerald-300 uppercase"
                    >
                      Get Exact Breakdown on WhatsApp
                    </label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        id="estimator-wa-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={16}
                        required
                        value={waPhone}
                        onChange={(e) => {
                          setWaPhone(e.target.value);
                          if (waSavedUrl) setWaSavedUrl(null);
                        }}
                        placeholder="Your 10-digit WhatsApp No."
                        className="min-w-0 flex-1 rounded-full border border-white/25 bg-charcoal px-4 py-2.5 text-xs text-offwhite placeholder:text-offwhite/50 focus:border-emerald-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={waSending}
                        className="glass-btn inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-emerald-300/45 bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {waSending ? "Saving..." : "Send on WhatsApp"}
                      </button>
                    </div>
                    {waError && <p className="text-[11px] text-red-300">{waError}</p>}
                    {waSavedUrl && (
                      <div className="space-y-2 pt-1">
                        <p className="text-[11px] text-emerald-200">
                          Saved! Tap below to open WhatsApp with your {formatLakhs(lowEstimate)} – {formatLakhs(highEstimate)} estimate.
                        </p>
                        <a
                          href={waSavedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-300/60 bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Open WhatsApp Breakdown
                        </a>
                      </div>
                    )}
                  </form>
                  <button
                    type="button"
                    onClick={() => {
                      trackConversionClick("quote");
                      setShowBoqForm(true);
                    }}
                    className="glass-btn flex w-full items-center justify-center gap-2 rounded-full border border-[#F2D59B]/60 bg-brass/90 px-5 py-3 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite/95"
                  >
                    Book Free Site Visit for This Range
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBoqSubmit} className="mt-6 space-y-3">
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <input
                    type="text"
                    maxLength={80}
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
                    maxLength={16}
                    required
                    placeholder="10-Digit Mobile Number *"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full rounded-lg border border-offwhite/20 bg-charcoal px-3.5 py-2.5 text-xs text-offwhite placeholder:text-offwhite/45 focus:border-brass focus:outline-none"
                  />
                  <input
                    type="text"
                    maxLength={160}
                    required
                    placeholder="Locality / City (e.g., Model Town, Noida, Gurgaon) *"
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
