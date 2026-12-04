"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppLeadUrl } from "@/data/northx";
import { trackEvent } from "@/lib/analyticsClient";

const INQUIRY_TYPES = [
  "Interior Design",
  "Exterior Facade",
  "With-Material Turnkey Construction",
];
const PROPERTY_SIZES = ["2BHK", "3BHK", "4BHK", "Builder Floor", "Villa"];
const BUDGET_TIERS = ["₹10–20L", "₹20–40L", "₹40–75L", "₹75L+"];
const TIMELINES = ["Immediate (Within 15 Days)", "Within 30 Days", "1–3 Months", "Planning Stage"];

export default function InquiryForm() {
  const [step, setStep] = useState<1 | 2>(1);

  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[2]);
  const [propertySize, setPropertySize] = useState(PROPERTY_SIZES[1]);
  const [budgetTier, setBudgetTier] = useState(BUDGET_TIERS[1]);
  const [timelineToStart, setTimelineToStart] = useState(TIMELINES[1]);

  const [clientName, setClientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [projectLocality, setProjectLocality] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadSource: "Form",
          inquiryType,
          propertySize,
          budgetTier,
          timelineToStart,
          clientName,
          phoneNumber,
          projectLocality,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your inputs.");
      } else {
        setDone(true);
        trackEvent("lead_submitted", { locality: projectLocality });
      }
    } catch {
      setError("Could not submit right now. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="inquiry-form" className="bg-offwhite py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-charcoal/15 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
                2-Step Site Consultation &amp; BOQ
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-charcoal">
                Book Your Delhi NCR Site Assessment
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span
                className={`rounded-sm px-2.5 py-1 ${
                  step === 1 ? "bg-charcoal text-brass" : "bg-stone-soft text-charcoal/60"
                }`}
              >
                Step 1 · Scope
              </span>
              <span
                className={`rounded-sm px-2.5 py-1 ${
                  step === 2 ? "bg-charcoal text-brass" : "bg-stone-soft text-charcoal/60"
                }`}
              >
                Step 2 · Contact
              </span>
            </div>
          </div>

          {done ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-brass-dark" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                Consultation Request Confirmed
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/75">
                Thank you, {clientName}. Your {inquiryType} request for{" "}
                {projectLocality} ({propertySize}, {budgetTier}) has been logged
                for our project director.
              </p>
              <a
                href={buildWhatsAppLeadUrl({
                  source: "Site Assessment Form",
                  name: clientName,
                  phone: phoneNumber,
                  locality: projectLocality,
                  scope: inquiryType,
                  size: propertySize,
                  budget: budgetTier,
                  timeline: timelineToStart,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-emerald-600 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Send Details on WhatsApp Now
              </a>
            </div>
          ) : step === 1 ? (
            <div className="mt-7 space-y-6">
              <div>
                <label className="block text-xs font-semibold tracking-wider text-charcoal/75 uppercase">
                  Inquiry Type
                </label>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {INQUIRY_TYPES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setInquiryType(option)}
                      className={`rounded-sm border px-3.5 py-3 text-left text-xs font-medium transition ${
                        inquiryType === option
                          ? "border-charcoal bg-charcoal text-brass"
                          : "border-charcoal/15 bg-offwhite text-charcoal hover:border-brass"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-charcoal/75 uppercase">
                    Property Size
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROPERTY_SIZES.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPropertySize(option)}
                        className={`rounded-sm border px-3 py-2 text-xs font-medium transition ${
                          propertySize === option
                            ? "border-charcoal bg-charcoal text-brass"
                            : "border-charcoal/15 bg-offwhite text-charcoal"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-charcoal/75 uppercase">
                    Estimated Budget Tier
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BUDGET_TIERS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudgetTier(option)}
                        className={`rounded-sm border px-3 py-2 text-xs font-medium transition ${
                          budgetTier === option
                            ? "border-charcoal bg-charcoal text-brass"
                            : "border-charcoal/15 bg-offwhite text-charcoal"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-charcoal/75 uppercase">
                  Timeline to Start
                </label>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-4">
                  {TIMELINES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTimelineToStart(option)}
                      className={`rounded-sm border px-3 py-2.5 text-xs font-medium transition ${
                        timelineToStart === option
                          ? "border-charcoal bg-charcoal text-brass"
                          : "border-charcoal/15 bg-offwhite text-charcoal"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-6 py-3.5 text-xs font-semibold tracking-wider text-offwhite uppercase transition hover:bg-brass hover:text-charcoal"
                >
                  Continue to Site Details
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="rounded-sm bg-offwhite px-4 py-3 text-xs text-charcoal/80">
                Selected: <strong>{inquiryType}</strong> · {propertySize} ·{" "}
                {budgetTier} · {timelineToStart}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-charcoal uppercase">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g., Tarun Kumar"
                    className="w-full rounded-sm border border-charcoal/20 px-3.5 py-3 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-charcoal uppercase">
                    10-Digit Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-sm border border-charcoal/20 px-3.5 py-3 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-charcoal uppercase">
                  Project Locality / Site Address (Delhi &amp; NCR) *
                </label>
                <input
                  type="text"
                  required
                  value={projectLocality}
                  onChange={(e) => setProjectLocality(e.target.value)}
                  placeholder="e.g., Model Town, Pitampura, GK, Gurugram, Noida"
                  className="w-full rounded-sm border border-charcoal/20 px-3.5 py-3 text-sm focus:border-brass focus:outline-none"
                />
              </div>

              {error && <p className="text-xs font-medium text-red-600">{error}</p>}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/70 hover:text-charcoal"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Scope
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-sm bg-brass px-7 py-3.5 text-xs font-semibold tracking-wider text-charcoal uppercase transition hover:bg-charcoal hover:text-offwhite disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Confirm Free Site Visit"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
