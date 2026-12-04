import { Building2, CheckCircle2, FileSpreadsheet, ShieldCheck } from "lucide-react";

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
      "Walk into our studio at House No. 16, Priyadarshini Vihar, Bhama Shah Marg (in front of Guru Harkishan Public School, 4.6★ on Google) or tour live sites.",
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
              Single-Contract Turnkey Precision for North Delhi Homes
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              North-X Interior Exterior eliminates the friction of coordinating
              separate architects, facade fabricators, and interior contractors.
              From structural civil execution to Italian stone, modular joinery,
              and modern elevations, we deliver fixed-specification homes on
              locked schedules.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-charcoal/10 pt-6">
              <div>
                <p className="font-serif text-3xl font-semibold text-charcoal">89+</p>
                <p className="text-xs text-charcoal/65">North Delhi Projects</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-charcoal">11</p>
                <p className="text-xs text-charcoal/65">Live Sites Open</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-charcoal">10 Yr</p>
                <p className="text-xs text-charcoal/65">Modular Warranty</p>
              </div>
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
