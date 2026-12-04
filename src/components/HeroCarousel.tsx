"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Ruler } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/northx";

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FLAGSHIP_PROJECTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = FLAGSHIP_PROJECTS[index];

  return (
    <section className="relative overflow-hidden bg-charcoal text-offwhite">
      <div className="relative h-[580px] sm:h-[640px] lg:h-[700px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={`${current.title} — ${current.locality}`}
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/30" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-brass/50 bg-charcoal/70 px-3.5 py-1 text-[11px] font-medium tracking-[0.18em] text-brass uppercase backdrop-blur-sm">
                North-X Interior Exterior · Turnkey With-Material Studio
              </p>

              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-offwhite sm:text-5xl lg:text-6xl">
                Best Interior &amp; Exterior Designer in North Delhi
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/85 sm:text-base">
                Design-to-handover with-material turnkey contracts for 2BHK–4BHK
                homes, builder floors, and independent villas across North Delhi
                &amp; all of Delhi NCR — including South &amp; West Delhi,
                Gurugram, Noida, Faridabad, and Ghaziabad.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#estimator"
                  className="inline-flex items-center gap-2 rounded-sm bg-brass px-6 py-3.5 text-xs font-semibold tracking-wider text-charcoal uppercase transition hover:bg-offwhite"
                >
                  Get With-Material Estimate
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#localities"
                  className="inline-flex items-center gap-2 rounded-sm border border-offwhite/35 bg-charcoal/50 px-5 py-3.5 text-xs font-medium tracking-wider text-offwhite uppercase backdrop-blur-sm transition hover:border-brass hover:text-brass"
                >
                  Book a Live Site Visit
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-offwhite/15 bg-charcoal/80 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between text-[11px] font-medium tracking-widest text-brass uppercase">
                  <span>
                    Featured Project {index + 1} / {FLAGSHIP_PROJECTS.length}
                  </span>
                  <span className="rounded-sm bg-brass/15 px-2 py-0.5 text-brass">
                    {current.scope}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-offwhite">
                  {current.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-offwhite/75">
                  {current.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-offwhite/10 pt-3 text-xs text-offwhite/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-brass" />
                    {current.locality}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Ruler className="h-3.5 w-3.5 text-brass" />
                    {current.areaSqFt.toLocaleString("en-IN")} sq.ft.
                  </span>
                  <span className="text-offwhite/65">Handover: {current.duration}</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {FLAGSHIP_PROJECTS.map((project, i) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`View ${project.title}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === index ? "w-7 bg-brass" : "w-2 bg-offwhite/30"
                        }`}
                      />
                    ))}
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
                      className="rounded-sm border border-offwhite/20 p-1.5 text-offwhite/80 hover:border-brass hover:text-brass"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setIndex((prev) => (prev + 1) % FLAGSHIP_PROJECTS.length)
                      }
                      aria-label="Next project"
                      className="rounded-sm border border-offwhite/20 p-1.5 text-offwhite/80 hover:border-brass hover:text-brass"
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
