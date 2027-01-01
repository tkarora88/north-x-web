"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Ruler, Star } from "lucide-react";
import { BRAND, FLAGSHIP_PROJECTS } from "@/data/northx";
import { trackConversionClick } from "@/lib/analyticsClient";

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FLAGSHIP_PROJECTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = FLAGSHIP_PROJECTS[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-charcoal text-offwhite"
    >
      <div className="relative flex min-h-[640px] items-end lg:min-h-[700px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.3, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={`${current.title} — ${current.locality}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/35 to-charcoal/15" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-charcoal/25 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-brass/55 bg-black/50 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#F2D59B] uppercase backdrop-blur-md">
                Est. 2008 · North-X Exterior and Interior Studio
              </p>

              <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-tight text-white [text-shadow:0_2px_0_rgba(20,20,22,0.92),0_10px_24px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-[3.5rem]">
                Best{" "}
                <span className="bg-gradient-to-b from-[#FFF1CC] via-[#DFB96E] to-[#B88F40] bg-clip-text italic text-transparent pr-1 [text-shadow:none] [filter:drop-shadow(0_2px_0_#5C4214)_drop-shadow(0_8px_16px_rgba(0,0,0,0.55))]">
                  Front Elevation &amp; Interior
                </span>{" "}
                Contractor in{" "}
                <span className="underline decoration-brass/80 decoration-2 underline-offset-8">
                  North Delhi
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.65)] sm:text-base">
                Weather-sealed HPL, 4mm PVDF ACP, WPC &amp; aluminium louver
                front elevations, toughened glass railings, and turnkey
                interiors across Model Town, Civil Lines, Pitampura, Hudson
                Lane, Ashok Vihar, West Delhi, Noida &amp; Gurgaon.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-offwhite/90">
                <span className="inline-flex items-center gap-1 font-semibold text-[#F2D59B]">
                  <Star className="h-3.5 w-3.5 fill-brass text-brass" />
                  {BRAND.googleRating}★ ({BRAND.googleReviewCount} Google Reviews)
                </span>
                <span className="text-white/40">·</span>
                <span>89+ Handovers Since 2008</span>
                <span className="text-white/40">·</span>
                <span>Weather-Sealed Facade Experts</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="#estimator"
                  onClick={() => trackConversionClick("quote")}
                  className="glass-btn inline-flex items-center gap-2 rounded-full border border-[#F2D59B]/60 bg-brass/90 px-6 py-3.5 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite/95"
                >
                  Get With-Material Estimate
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#inquiry-form"
                  onClick={() => trackConversionClick("quote")}
                  className="glass-btn inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3.5 text-xs font-medium tracking-wider text-offwhite uppercase hover:border-brass hover:bg-white/20 hover:text-brass"
                >
                  Book Free Site Assessment
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="hero-card-3d rounded-2xl border border-white/25 bg-charcoal/20 bg-gradient-to-br from-white/15 via-white/5 to-transparent p-5 shadow-[0_12px_36px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md">
                <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-brass uppercase">
                  <span className="tabular-nums">
                    Featured Project {index + 1} / {FLAGSHIP_PROJECTS.length}
                  </span>
                  <span className="rounded-lg border border-brass/35 bg-brass/15 px-2.5 py-0.5 text-brass">
                    {current.scope}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-offwhite">
                  {current.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-offwhite/85">
                  {current.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/15 pt-3 text-xs text-offwhite/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-brass" />
                    {current.locality}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Ruler className="h-3.5 w-3.5 text-brass" />
                    {current.areaSqFt.toLocaleString("en-IN")} sq.ft.
                  </span>
                  <span className="text-offwhite/80">Handover: {current.duration}</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-0.5">
                      {FLAGSHIP_PROJECTS.map((project, i) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setIndex(i)}
                          aria-label={`View ${project.title}`}
                          className="flex h-6 min-w-6 items-center justify-center rounded-full px-1"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                              i === index ? "w-7 bg-brass" : "w-2 bg-white/45"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <Link
                      href={`/projects/${current.id}`}
                      className="text-[11px] font-semibold text-brass underline-offset-4 hover:underline"
                    >
                      Case Study →
                    </Link>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setIndex(
                          (prev) =>
                            (prev - 1 + FLAGSHIP_PROJECTS.length) %
                            FLAGSHIP_PROJECTS.length
                        )
                      }
                      aria-label="Previous project"
                      className="glass-btn rounded-full border border-white/30 bg-white/15 p-1.5 text-offwhite/90 hover:border-brass hover:bg-white/25 hover:text-brass"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setIndex((prev) => (prev + 1) % FLAGSHIP_PROJECTS.length)
                      }
                      aria-label="Next project"
                      className="glass-btn rounded-full border border-white/30 bg-white/15 p-1.5 text-offwhite/90 hover:border-brass hover:bg-white/25 hover:text-brass"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
