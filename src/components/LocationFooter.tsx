import { Clock, ExternalLink, Mail, MapPin, Phone, Star, Youtube } from "lucide-react";
import { BRAND } from "@/data/northx";

export default function LocationFooter() {
  return (
    <footer className="bg-charcoal pb-24 pt-16 text-offwhite sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-sm bg-offwhite p-0.5">
                <img
                  src="/images/logo.png"
                  alt="North-X Interior Exterior Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-brass uppercase">
                  North Delhi Branch Studio
                </p>
                <h2 className="mt-0.5 font-serif text-3xl font-semibold">
                  {BRAND.name}
                </h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-offwhite/75">
              Visit our North Delhi studio to inspect full-scale plywood, HPL
              louver, hardware, and stone samples before finalizing your turnkey
              contract.
            </p>

            <div className="mt-6 space-y-3.5 text-sm text-offwhite/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <span>{BRAND.branchAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brass" />
                <a href={BRAND.phoneHref} className="hover:text-brass">
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brass" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-brass">
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-brass" />
                <span>{BRAND.hours}</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="h-4 w-4 shrink-0 fill-brass text-brass" />
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass"
                >
                  {BRAND.googleRating} ★ ({BRAND.googleReviewCount} Google Reviews) · View Google Business Profile
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Youtube className="h-4 w-4 shrink-0 text-brass" />
                <a
                  href={BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass"
                >
                  {BRAND.handle} Walkthroughs
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-offwhite/15 bg-black/20">
              <iframe
                title="North-X Interior Exterior Office Map"
                src={`https://www.google.com/maps?q=${BRAND.geo.latitude},${BRAND.geo.longitude}&z=17&output=embed`}
                className="h-72 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-offwhite/60">
                Pin: Bhama Shah Marg, near Nanak Piao Gurudwara, Priyadarshini Vihar
              </span>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-brass hover:underline"
              >
                Open Google Business Profile &amp; Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-offwhite/10 pt-6 text-xs text-offwhite/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Best Interior &amp;
            Exterior Designer in North Delhi &amp; Delhi NCR.
          </p>
          <p>
            North, South, West &amp; East Delhi · Gurugram · Noida · Faridabad · Ghaziabad
          </p>
        </div>
      </div>
    </footer>
  );
}
