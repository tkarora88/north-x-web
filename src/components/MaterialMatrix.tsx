"use client";

import { useState } from "react";
import { Shield } from "lucide-react";
import { FinishTierKey, MATERIAL_MATRIX } from "@/data/northx";

const TIERS: { key: FinishTierKey; subtitle: string }[] = [
  { key: "Essential", subtitle: "Durable Core Standards" },
  { key: "Premium", subtitle: "Most Popular for Builder Floors" },
  { key: "Luxury", subtitle: "Signature Villa Specification" },
];

export default function MaterialMatrix() {
  const [highlightTier, setHighlightTier] = useState<FinishTierKey>("Premium");

  return (
    <section id="materials" className="bg-offwhite py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              Material Standards Matrix
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Zero Brand Dilution. Verified in Every BOQ.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal/70">
              Compare the exact structural, plywood, hardware, electrical,
              sanitaryware, and exterior facade brands included in our
              with-material contracts.
            </p>
          </div>

          <div className="inline-flex rounded-sm border border-charcoal/15 bg-white p-1">
            {TIERS.map((tier) => (
              <button
                key={tier.key}
                type="button"
                onClick={() => setHighlightTier(tier.key)}
                className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition ${
                  highlightTier === tier.key
                    ? "bg-charcoal text-brass"
                    : "text-charcoal/70 hover:text-charcoal"
                }`}
              >
                {tier.key}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-sm border border-charcoal/15 bg-white shadow-sm">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-charcoal/10 bg-charcoal text-offwhite">
                <th className="px-5 py-4 text-xs font-semibold tracking-wider uppercase">
                  Work Package
                </th>
                {TIERS.map((tier) => (
                  <th
                    key={tier.key}
                    className={`px-5 py-4 text-xs font-semibold tracking-wider uppercase ${
                      highlightTier === tier.key ? "bg-brass/20 text-brass" : ""
                    }`}
                  >
                    <div>{tier.key}</div>
                    <div className="mt-0.5 text-[10px] font-normal text-offwhite/65 normal-case">
                      {tier.subtitle}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10">
              {MATERIAL_MATRIX.map((row) => (
                <tr key={row.category} className="hover:bg-offwhite/60">
                  <td className="px-5 py-4 font-semibold text-charcoal">
                    <span className="inline-flex items-center gap-2">
                      <Shield className="h-3.5 w-3.5 text-brass-dark" />
                      {row.category}
                    </span>
                  </td>
                  <td
                    className={`px-5 py-4 text-xs leading-relaxed text-charcoal/80 ${
                      highlightTier === "Essential" ? "bg-brass/5 font-medium" : ""
                    }`}
                  >
                    {row.essential}
                  </td>
                  <td
                    className={`px-5 py-4 text-xs leading-relaxed text-charcoal/80 ${
                      highlightTier === "Premium" ? "bg-brass/10 font-medium" : ""
                    }`}
                  >
                    {row.premium}
                  </td>
                  <td
                    className={`px-5 py-4 text-xs leading-relaxed text-charcoal/80 ${
                      highlightTier === "Luxury" ? "bg-brass/10 font-medium" : ""
                    }`}
                  >
                    {row.luxury}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
