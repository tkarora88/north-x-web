"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Ruler } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/northx";
import SiteGalleryShowcase from "@/components/SiteGalleryShowcase";

const FILTERS = ["All", "Turnkey", "Interior", "Exterior"] as const;
type FilterScope = (typeof FILTERS)[number];

export default function ProjectsPortfolio() {
  const [activeScope, setActiveScope] = useState<FilterScope>("All");

  const visibleProjects =
    activeScope === "All"
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((project) => project.scope === activeScope);

  return (
    <section id="projects" className="scroll-mt-20 border-b border-charcoal/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              Our Projects &amp; Portfolio
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Signature Delhi NCR Residences &amp; Facades
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal/70">
              Browse completed and ongoing turnkey builder floors, renovations,
              and modern elevations across Civil Lines, Hudson Lane, Model Town,
              Pushpanjali Enclave, Ashok Vihar, Shalimar Bagh, and Gurgaon.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-charcoal/15 bg-white/70 p-1.5 backdrop-blur-md">
            {FILTERS.map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => setActiveScope(scope)}
                className={`glass-btn-light rounded-full px-4 py-1.5 text-xs font-semibold ${
                  activeScope === scope
                    ? "border border-brass/50 bg-charcoal/90 text-brass"
                    : "border border-transparent bg-white/60 text-charcoal/80 hover:border-charcoal/15 hover:text-charcoal"
                }`}
              >
                {scope}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="card-3d-tilt group flex flex-col justify-between overflow-hidden rounded-xl border border-charcoal/10 bg-offwhite shadow-sm hover:border-brass"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} in ${project.locality}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[10px] font-semibold tracking-wider text-brass uppercase backdrop-blur-md">
                    {project.scope}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3.5 border-t border-charcoal/10 pt-3.5 text-xs text-charcoal/80">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-brass-dark" />
                      {project.locality}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Ruler className="h-3.5 w-3.5 text-brass-dark" />
                      {project.areaSqFt.toLocaleString("en-IN")} sq.ft.
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-brass-dark" />
                      {project.duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-charcoal/10 bg-white px-6 py-3.5 text-xs font-semibold">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-brass-dark"
                >
                  View Case Study
                  <span className="sr-only">: {project.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/#estimator"
                  className="text-brass-dark transition hover:underline"
                >
                  Estimate Similar
                </Link>
              </div>
            </article>
          ))}
        </div>

        <SiteGalleryShowcase />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-charcoal/10 bg-offwhite px-6 py-5 text-xs">
          <p className="text-charcoal/80">
            Want to inspect material quality or visit an active North Delhi site?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#materials"
              className="glass-btn-light rounded-full border border-charcoal/20 bg-white/80 px-4 py-2 font-semibold text-charcoal hover:border-brass"
            >
              View Material Standards
            </Link>
            <Link
              href="/contact"
              className="glass-btn inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-charcoal/90 px-5 py-2 font-semibold text-offwhite hover:bg-brass/95 hover:text-charcoal"
            >
              Contact Studio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
