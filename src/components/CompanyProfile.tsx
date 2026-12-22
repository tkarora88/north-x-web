import { ArrowRight, Building2, CheckCircle2, ExternalLink, FileSpreadsheet, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { BRAND } from "@/data/northx";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% With-Material Accountability",
    detail:
      "Every ply sheet, aluminum section, and plumbing valve is brand-locked in your signed BOQ before work starts.",
  },
  {
    icon: Building2,
    title: "In-House Architects, Engineers & Masons",
    detail:
      "No fragmented sub-contracting—one dedicated North Delhi execution team manages civil, facade, and bespoke interiors.",
  },
  {
    icon: FileSpreadsheet,
    title: "Transparent Milestone Billing",
    detail:
      "Stage-wise payments tied to verified site completion (civil framing, MEP rough-in, joinery, finishing, handover).",
  },
  {
    icon: CheckCircle2,
    title: "Priyadarshini Vihar Studio",
    detail:
      "Walk into our studio at House No. 17, Priyadarshini Vihar, Bhama Shah Marg (in front of Guru Harkishan Public School, 4.6★ on Google) or tour live sites.",
  },
];

export default function CompanyProfile() {
  return (
    <section
      id="company-profile"
      className="border-b border-charcoal/10 bg-offwhite py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              Company Profile · @north_xinteriors
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Single-Contract Turnkey Precision Since 2008
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              North-X Exterior and Interior eliminates the friction of coordinating
              separate architects, facade fabricators, and interior contractors across
              North Delhi, West Delhi &amp; Gurgaon. From structural civil execution to
              Italian stone, modular joinery, and modern elevations, we deliver
              fixed-specification homes on locked schedules.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-charcoal/10 pt-6">
              <div>
                <p className="font-serif text-3xl font-semibold tabular-nums text-charcoal">89+</p>
                <p className="text-xs text-charcoal/65">Delhi NCR Handovers</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold tabular-nums text-charcoal">Est. 2008</p>
                <p className="text-xs text-charcoal/65">18+ Years Execution</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold tabular-nums text-charcoal">10 Yr</p>
                <p className="text-xs text-charcoal/65">BWP Modular Warranty</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-charcoal/75">
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 font-semibold text-charcoal transition hover:border-brass"
              >
                <Star className="h-3.5 w-3.5 fill-brass text-brass" />
                {BRAND.googleRating}★ ({BRAND.googleReviewCount} Google Reviews)
                <ExternalLink className="h-3 w-3 text-brass-dark" />
              </a>
              <Link href="/terms" className="text-charcoal/65 underline-offset-4 hover:text-brass-dark hover:underline">
                BOQ &amp; Warranty Terms
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-5 border-t border-charcoal/10 pt-5 text-xs font-semibold">
              <Link href="/#projects" className="inline-flex items-center gap-1 text-brass-dark hover:underline">
                Explore Our Projects &amp; Portfolio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-1 text-charcoal hover:text-brass-dark">
                Visit Priyadarshini Vihar Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-charcoal/10 bg-white p-6 transition hover:border-brass"
                >
                  <Icon className="h-5 w-5 text-brass-dark" />
                  <h3 className="mt-3 text-base font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
