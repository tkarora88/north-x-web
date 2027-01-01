import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { CORE_SERVICES } from "@/data/northx";

const SERVICE_LINKS: Record<string, string> = {
  turnkey: "/services/builder-floor-interior-package",
  exterior: "/services/hpl-sheet-installation",
  interiors: "/services/modular-kitchen-wardrobe",
};

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-stone-soft/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              Core Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Front Elevation Facades, Turnkey Builds &amp; Interiors Under One Roof
            </h2>
          </div>
          <a
            href="#inquiry-form"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal uppercase hover:text-brass-dark"
          >
            Request Site Assessment
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="card-3d-tilt flex flex-col justify-between rounded-xl border border-charcoal/10 bg-white p-7 shadow-sm hover:border-brass"
            >
              <div>
                <span className="inline-block rounded-sm bg-charcoal px-2.5 py-1 text-[10px] font-semibold tracking-widest text-brass uppercase">
                  {service.tag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-charcoal/10 pt-5">
                  {service.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-charcoal/80"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-dark" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-charcoal/10 pt-4 text-xs font-semibold tracking-wider uppercase">
                <Link
                  href={SERVICE_LINKS[service.id] ?? "/#estimator"}
                  className="inline-flex items-center gap-1 text-charcoal hover:text-brass-dark"
                >
                  Explore Details
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#estimator"
                  className="text-brass-dark hover:underline"
                >
                  Estimate Cost
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
