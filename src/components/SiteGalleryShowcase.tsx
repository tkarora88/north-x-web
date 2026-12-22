"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, MapPin, MoveHorizontal, X } from "lucide-react";
import {
  BEFORE_AFTER_TRANSFORMATIONS,
  SITE_GALLERY_PHOTOS,
  type BeforeAfterPair,
  type GalleryPhoto,
} from "@/data/northx";

function BeforeAfterCard({ item }: { item: BeforeAfterPair }) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <article className="card-3d-tilt flex flex-col justify-between overflow-hidden rounded-xl border border-charcoal/10 bg-white p-5 shadow-sm hover:border-brass">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-lg border border-brass/35 bg-brass/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-brass-dark uppercase">
            {item.category} Before → After
          </span>
          <span className="text-[11px] font-medium text-charcoal/55">Drag slider</span>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-xl bg-charcoal/5 select-none">
          <Image
            src={item.afterImage}
            alt={item.afterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <Image
              src={item.beforeImage}
              alt={item.beforeAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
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

          <span className="absolute left-2.5 top-2.5 rounded-lg bg-charcoal/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-offwhite uppercase backdrop-blur-sm">
            Before
          </span>
          <span className="absolute right-2.5 top-2.5 rounded-lg bg-brass/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-charcoal uppercase backdrop-blur-sm">
            After North-X
          </span>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label={`Before and after slider for ${item.title}`}
          className="mt-3 w-full accent-[#C5A059]"
        />
      </div>

      <div className="mt-2">
        <h4 className="font-serif text-xl font-semibold text-charcoal">{item.title}</h4>
        {item.location ? (
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brass-dark">
            <MapPin className="h-3 w-3 shrink-0" />
            {item.location}
          </p>
        ) : null}
        <p className="mt-1 text-xs leading-relaxed text-charcoal/70">{item.summary}</p>
      </div>
    </article>
  );
}

const GALLERY_FILTERS = ["All", "Exterior", "Interior"] as const;
type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export default function SiteGalleryShowcase() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const photos =
    filter === "All"
      ? SITE_GALLERY_PHOTOS
      : SITE_GALLERY_PHOTOS.filter((item) => item.category === filter);

  const lightboxIndex = lightbox
    ? photos.findIndex((item) => item.id === lightbox.id)
    : -1;

  function stepLightbox(delta: number) {
    if (!photos.length || lightboxIndex < 0) return;
    const nextIdx = (lightboxIndex + delta + photos.length) % photos.length;
    setLightbox(photos[nextIdx]);
  }

  return (
    <div className="mt-16 space-y-14 border-t border-charcoal/10 pt-14">
      <div>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              Before &amp; After Transformations
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
              From Bare Structure to Finished Landmark
            </h3>
          </div>
          <p className="max-w-md text-xs text-charcoal/70">
            Slide across any transformation below to compare the original site condition
            against completed North-X Exterior and Interior work.
          </p>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-3">
          {BEFORE_AFTER_TRANSFORMATIONS.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brass-dark uppercase">
              Completed &amp; Ongoing Work Gallery
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
              Real Site Photos — Delhi NCR &amp; Gurgaon
            </h3>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-charcoal/15 bg-white/70 p-1.5 backdrop-blur-md">
            {GALLERY_FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`glass-btn-light rounded-full px-4 py-1.5 text-xs font-semibold ${
                  filter === tab
                    ? "border border-brass/50 bg-charcoal/90 text-brass"
                    : "border border-transparent bg-white/60 text-charcoal/80 hover:border-charcoal/15 hover:text-charcoal"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightbox(photo)}
              className="card-3d-tilt group relative overflow-hidden rounded-xl border border-charcoal/10 bg-offwhite text-left shadow-sm hover:border-brass"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-brass uppercase backdrop-blur-sm">
                  {photo.tag}
                </span>
                <span className="glass-btn absolute right-3 top-3 rounded-full border border-white/25 bg-black/55 p-1.5 text-offwhite opacity-85 transition sm:opacity-0 sm:group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-semibold tracking-wider text-brass uppercase">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 font-serif text-base font-semibold text-offwhite">
                    {photo.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-charcoal shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/65 p-2 text-offwhite transition hover:bg-brass hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-[70vh] w-full bg-black">
              <Image
                src={lightbox.image}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
              {photos.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous gallery photo"
                    className="glass-btn absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/65 p-2 text-offwhite hover:border-brass hover:text-brass"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next gallery photo"
                    className="glass-btn absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/65 p-2 text-offwhite hover:border-brass hover:text-brass"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-offwhite">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-brass uppercase">
                  {lightbox.category} · {lightbox.tag}
                </p>
                <p className="font-serif text-lg font-semibold">{lightbox.title}</p>
              </div>
              <span className="text-xs text-offwhite/65">North-X Exterior and Interior</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
