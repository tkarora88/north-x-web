"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck2, MapPin, MoveHorizontal, PlayCircle, Quote } from "lucide-react";
import { BRAND, DELHI_NCR_ZONES, NORTH_DELHI_HUBS } from "@/data/northx";
import { trackEvent } from "@/lib/analyticsClient";

const HUB_LOCATION_SLUGS: Record<string, string> = {
  "Model Town": "model-town",
  "Pitampura": "pitampura",
  "Rohini": "rohini",
  "Ashok Vihar": "ashok-vihar",
  "Shalimar Bagh": "shalimar-bagh",
  "Civil Lines": "civil-lines",
};

export default function NeighborhoodHubs() {
  const [selectedHub, setSelectedHub] = useState(NORTH_DELHI_HUBS[0]);
  const [sliderPos, setSliderPos] = useState(52);

  function handleSelectHub(hub: (typeof NORTH_DELHI_HUBS)[number]) {
    setSelectedHub(hub);
    trackEvent("locality_view", { locality: hub.name });
  }

  return (
    <section
      id="localities"
      className="border-t border-charcoal/10 bg-stone-soft/45 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              North &amp; West Delhi Footprint · 11 Active Sites Across 6 Hubs
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Explore Completed &amp; Ongoing Projects by Locality
            </h2>
          </div>
          <a
            href="#inquiry-form"
            className="glass-btn inline-flex items-center gap-2 rounded-full border border-brass/40 bg-charcoal/90 px-5 py-3 text-xs font-semibold tracking-wider text-offwhite uppercase hover:bg-brass/95 hover:text-charcoal"
          >
            <CalendarCheck2 className="h-4 w-4 text-brass" />
            Book a Live Site Visit
          </a>
        </div>

        {/* Locality selector pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {NORTH_DELHI_HUBS.map((hub) => (
            <button
              key={hub.name}
              type="button"
              onClick={() => handleSelectHub(hub)}
              className={`glass-btn-light inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${
                selectedHub.name === hub.name
                  ? "border-brass/50 bg-charcoal/95 text-brass"
                  : "border-charcoal/15 bg-white/80 text-charcoal/80 hover:border-brass"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              {hub.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Selected Locality Card + Testimonial + Walkthrough */}
          <div className="flex flex-col justify-between rounded-xl border border-charcoal/10 bg-white p-7 shadow-sm lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-sm bg-brass/15 px-2.5 py-1 text-[11px] font-semibold text-brass-dark uppercase">
                  {selectedHub.status} in {selectedHub.name}
                </span>
                <span className="text-xs text-charcoal/65">
                  {selectedHub.completedProjects} Handovers in {selectedHub.name}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                {selectedHub.highlightProject}
              </h3>
              <p className="mt-2 text-sm text-charcoal/75">
                <strong>Specialty:</strong> {selectedHub.specialty}
              </p>

              <blockquote className="mt-6 rounded-sm border-l-2 border-brass bg-offwhite p-5">
                <Quote className="h-4 w-4 text-brass-dark" />
                <p className="mt-2 text-sm italic leading-relaxed text-charcoal/85">
                  &ldquo;{selectedHub.testimonial.quote}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-semibold text-charcoal">
                  {selectedHub.testimonial.author} ·{" "}
                  <span className="font-normal text-charcoal/65">
                    {selectedHub.testimonial.property}
                  </span>
                </footer>
              </blockquote>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-5">
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal hover:text-brass-dark"
              >
                <PlayCircle className="h-4 w-4 text-brass-dark" />
                Watch {BRAND.youtubeHandle}: {selectedHub.walkthroughTitle}
              </a>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/locations/${HUB_LOCATION_SLUGS[selectedHub.name] ?? "north-delhi"}`}
                  className="text-xs font-semibold text-charcoal underline-offset-4 hover:text-brass-dark hover:underline"
                >
                  {selectedHub.name} Services →
                </Link>
                <a
                  href="#inquiry-form"
                  className="text-xs font-semibold tracking-wider text-brass-dark uppercase underline-offset-4 hover:underline"
                >
                  Visit {selectedHub.name} Site →
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Before / After Facade Renovation Slider */}
          <div className="rounded-xl border border-charcoal/10 bg-white p-6 shadow-sm lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-brass-dark uppercase">
                  Before / After Facade Transformation
                </p>
                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  Hudson Lane Architectural Night Elevation
                </h3>
              </div>
              <span className="text-xs font-medium text-charcoal/60">
                Drag slider
              </span>
            </div>

            <div className="relative h-72 w-full overflow-hidden rounded-xl sm:h-80 select-none">
              <Image
                src="/images/gallery/after-elevation-2.jpg"
                alt="After North-X architectural LED-lit night facade execution"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src="/images/gallery/before-elevation-2.jpg"
                  alt="Before renovation bare facade with scaffolding in Hudson Lane"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div
                className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-brass shadow"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass bg-charcoal p-1.5 text-brass">
                  <MoveHorizontal className="h-3.5 w-3.5" />
                </div>
              </div>

              <span className="absolute left-3 top-3 rounded-lg bg-charcoal/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-offwhite uppercase backdrop-blur-sm">
                Before
              </span>
              <span className="absolute right-3 top-3 rounded-lg bg-brass/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-charcoal uppercase backdrop-blur-sm">
                After North-X
              </span>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after renovation comparison slider"
              className="mt-4 w-full accent-[#C5A059]"
            />
          </div>
        </div>

        {/* North & West Delhi Coverage Strip */}
        <div className="mt-8 rounded-xl border border-charcoal/10 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/10 pb-3.5">
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              Dedicated Locality Pages &amp; Execution Zones
            </h3>
            <Link
              href="/locations/north-delhi"
              className="glass-btn inline-flex items-center gap-1.5 rounded-full border border-brass/35 bg-charcoal/90 px-3.5 py-1.5 text-[11px] font-semibold text-brass hover:bg-brass/95 hover:text-charcoal"
            >
              View North Delhi Hub
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {DELHI_NCR_ZONES.map((item) => (
              <div key={item.zone} className="rounded-lg bg-offwhite p-4">
                <p className="text-xs font-semibold tracking-wider text-brass-dark uppercase">
                  {item.zone}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/80">
                  {item.areas}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
