"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ExternalLink, MapPin } from "lucide-react";
import { BRAND } from "@/data/northx";

export default function FooterMapEmbed() {
  const pathname = usePathname();
  const [loaded, setLoaded] = useState(false);

  const showMap = pathname === "/contact" || loaded;

  return (
    <div className="relative h-72 overflow-hidden rounded-xl border border-white/15 bg-[#242427] sm:h-80">
      {showMap ? (
        <iframe
          title="North-X Exterior and Interior Office Map"
          src={`https://www.google.com/maps?q=${BRAND.geo.latitude},${BRAND.geo.longitude}&z=17&output=embed`}
          loading="lazy"
          className="h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-xs text-offwhite/75">
          <MapPin className="mb-2 h-6 w-6 text-brass" />
          <p className="font-serif text-base font-semibold text-offwhite">
            {BRAND.name} · Priyadarshini Vihar Studio
          </p>
          <p className="mt-1 max-w-sm text-offwhite/70">{BRAND.branchAddress}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="glass-btn inline-flex items-center gap-1.5 rounded-full border border-brass/45 bg-brass/85 px-4 py-1.5 text-[11px] font-semibold text-charcoal hover:bg-brass"
            >
              Load Interactive Map
            </button>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold text-offwhite hover:border-brass hover:text-brass"
            >
              Open Google Maps
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
