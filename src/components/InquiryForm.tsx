"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { buildWhatsAppLeadUrl } from "@/data/northx";
import { trackConversionClick, trackEvent } from "@/lib/analyticsClient";

const INQUIRY_TYPES = [
  "Exterior Front Elevation & Facade",
  "With-Material Turnkey Construction",
  "Interior Design",
];
const SERVICE_OPTIONS = [
  "HPL Sheet Installation",
  "ACP Sheet Installation",
  "WPC / Aluminium / Charcoal Louvers",
  "Exterior Elevation & Cladding",
  "Complete Home Interior",
  "Modular Kitchen & Wardrobe",
  "False Ceiling / PVC / 2x2 Tiles",
  "SPC & Wooden Flooring",
  "HDHMR / Plywood / Fluted / UV Marble",
  "Interior Renovation / Small Upgrade",
  "Material Supply / BOQ / Turnkey",
];
const PROPERTY_SIZES = ["Starter / Room", "2BHK", "3BHK", "4BHK", "Builder Floor", "Villa"];
const BUDGET_TIERS = [
  "₹2–5 lakh",
  "₹5–12 lakh",
  "₹12–25 lakh",
  "₹25–45 lakh",
  "₹45–75 lakh",
  "₹75 lakh – ₹1.2 Cr+",
];
const TIMELINES = ["Immediate (Within 15 Days)", "Within 30 Days", "1–3 Months", "Planning Stage"];

export default function InquiryForm() {
  const [showOptions, setShowOptions] = useState(false);

  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [serviceRequired, setServiceRequired] = useState(SERVICE_OPTIONS[3]);
  const [propertySize, setPropertySize] = useState(PROPERTY_SIZES[0]);
  const [budgetTier, setBudgetTier] = useState(BUDGET_TIERS[0]);
  const [timelineToStart, setTimelineToStart] = useState(TIMELINES[1]);

  const [clientName, setClientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [projectLocality, setProjectLocality] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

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
          serviceRequired,
          propertySize,
          budgetTier,
          timelineToStart,
          clientName: clientName.trim(),
          phoneNumber: phoneNumber.trim(),
          projectLocality: projectLocality.trim(),
          projectDescription: projectDescription.trim(),
          website: honeypot,
        }),
      });
      const isJson = res.headers.get("content-type")?.includes("application/json");
      const data = isJson ? await res.json() : {};
      if (!res.ok) {
        setError(data.error || "Please check your inputs.");
      } else {
        setDone(true);
        trackEvent("lead_submitted", { locality: projectLocality.trim() });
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
        <div className="rounded-xl border border-charcoal/15 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
                Quick 30-Second Quote &amp; Site Visit
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-charcoal">
                Book Your Free Site Assessment
              </h2>
            </div>
            <span className="rounded-sm bg-charcoal px-3 py-1.5 text-xs font-semibold text-brass">
              Direct Engineer Callback
            </span>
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
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Send Details on WhatsApp Now
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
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
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-charcoal uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g., Rajesh Sharma"
                    className="w-full rounded-lg border border-charcoal/20 px-3.5 py-3 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-charcoal uppercase">
                    10-Digit Mobile *
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={16}
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g., 98765 43210"
                    className="w-full rounded-lg border border-charcoal/20 px-3.5 py-3 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-charcoal uppercase">
                    Locality / City *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={160}
                    value={projectLocality}
                    onChange={(e) => setProjectLocality(e.target.value)}
                    placeholder="e.g., Model Town, Noida, Gurgaon"
                    className="w-full rounded-lg border border-charcoal/20 px-3.5 py-3 text-sm focus:border-brass focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-charcoal/10 bg-offwhite/70 p-4">
                <button
                  type="button"
                  onClick={() => setShowOptions((prev) => !prev)}
                  className="flex w-full items-center justify-between text-left text-xs font-semibold text-charcoal"
                >
                  <span>
                    Optional Project Preferences:{" "}
                    <span className="font-normal text-charcoal/70">
                      {inquiryType} · {propertySize} · {budgetTier}
                    </span>
                  </span>
                  {showOptions ? (
                    <ChevronUp className="h-4 w-4 text-brass-dark" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-brass-dark" />
                  )}
                </button>

                {showOptions && (
                  <div className="mt-4 space-y-5 border-t border-charcoal/10 pt-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-charcoal/75 uppercase">
                          Inquiry Type
                        </label>
                        <select
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="w-full rounded-sm border border-charcoal/20 bg-white px-3 py-2.5 text-xs focus:border-brass focus:outline-none"
                        >
                          {INQUIRY_TYPES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-charcoal/75 uppercase">
                          Service Required
                        </label>
                        <select
                          value={serviceRequired}
                          onChange={(e) => setServiceRequired(e.target.value)}
                          className="w-full rounded-sm border border-charcoal/20 bg-white px-3 py-2.5 text-xs focus:border-brass focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold tracking-wider text-charcoal/75 uppercase">
                          Property Size
                        </label>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {PROPERTY_SIZES.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setPropertySize(option)}
                              className={`glass-btn-light rounded-full border px-3 py-1.5 text-xs font-medium ${
                                propertySize === option
                                  ? "border-brass/50 bg-charcoal/95 text-brass"
                                  : "border-charcoal/15 bg-white/80 text-charcoal"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold tracking-wider text-charcoal/75 uppercase">
                          Estimated Budget
                        </label>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {BUDGET_TIERS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setBudgetTier(option)}
                              className={`glass-btn-light rounded-full border px-3 py-1.5 text-xs font-medium ${
                                budgetTier === option
                                  ? "border-brass/50 bg-charcoal/95 text-brass"
                                  : "border-charcoal/15 bg-white/80 text-charcoal"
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
                      <div className="mt-2 grid gap-2 sm:grid-cols-4">
                        {TIMELINES.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTimelineToStart(option)}
                            className={`rounded-full border px-3 py-2 text-xs font-medium transition ${
                              timelineToStart === option
                                ? "border-charcoal bg-charcoal text-brass"
                                : "border-charcoal/15 bg-white text-charcoal"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-charcoal/75 uppercase">
                        Project Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        maxLength={1000}
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="Brief scope (e.g., front elevation ACP/HPL, WPC louvers, modular kitchen, or full renovation)"
                        className="w-full rounded-sm border border-charcoal/20 bg-white px-3.5 py-2 text-sm focus:border-brass focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {error && <p className="text-xs font-medium text-red-600">{error}</p>}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-charcoal/75">
                  Zero spam — engineer callback within 2 working hours ·{" "}
                  <a href="/privacy" className="underline hover:text-brass-dark">
                    Privacy Policy
                  </a>
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  onClick={() => trackConversionClick("quote")}
                  className="glass-btn rounded-full border border-[#F2D59B]/60 bg-brass/90 px-7 py-3.5 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-charcoal hover:text-offwhite disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Book Free Site Visit"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
