import Image from "next/image";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Star, Youtube } from "lucide-react";
import FooterMapEmbed from "@/components/FooterMapEmbed";
import { BRAND } from "@/data/northx";

export default function LocationFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-charcoal pb-28 pt-16 text-offwhite sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg bg-offwhite p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="North-X Exterior and Interior Logo"
                  width={56}
                  height={56}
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
                  {BRAND.youtubeHandle} Walkthroughs
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                    BRAND.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass"
                >
                  WhatsApp Direct Quote
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FooterMapEmbed />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-offwhite/65">
                Landmark: Bhama Shah Marg · In Front of Guru Harkishan Public School, near Nanak Piao Gurudwara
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

        <div className="mt-12 grid gap-8 border-t border-offwhite/10 pt-8 text-xs text-offwhite/75 sm:grid-cols-3">
          <div>
            <p className="mb-3 font-semibold tracking-wider text-brass uppercase">
              Services
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              <li><Link href="/services/hpl-sheet-installation" className="hover:text-brass">HPL Sheet Cladding</Link></li>
              <li><Link href="/services/acp-sheet-installation" className="hover:text-brass">ACP Cladding</Link></li>
              <li><Link href="/services/wpc-exterior-louvers" className="hover:text-brass">WPC Louvers</Link></li>
              <li><Link href="/services/aluminium-charcoal-louvers" className="hover:text-brass">Aluminium Louvers</Link></li>
              <li><Link href="/services/builder-floor-interior-package" className="hover:text-brass">Builder Floor Package</Link></li>
              <li><Link href="/services/modular-kitchen-wardrobe" className="hover:text-brass">Modular Kitchens</Link></li>
              <li><Link href="/services/false-ceiling-solutions" className="hover:text-brass">False Ceilings &amp; PVC</Link></li>
              <li><Link href="/services/spc-wooden-flooring" className="hover:text-brass">SPC &amp; Flooring</Link></li>
              <li><Link href="/services/interior-renovation" className="hover:text-brass">Interior Renovation</Link></li>
              <li><Link href="/#services" className="hover:text-brass">All Services</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-semibold tracking-wider text-brass uppercase">
              Delhi NCR Hubs
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              <li><Link href="/locations/north-delhi" className="hover:text-brass">North Delhi</Link></li>
              <li><Link href="/locations/model-town" className="hover:text-brass">Model Town</Link></li>
              <li><Link href="/locations/pitampura" className="hover:text-brass">Pitampura</Link></li>
              <li><Link href="/locations/rohini" className="hover:text-brass">Rohini</Link></li>
              <li><Link href="/locations/ashok-vihar" className="hover:text-brass">Ashok Vihar</Link></li>
              <li><Link href="/locations/shalimar-bagh" className="hover:text-brass">Shalimar Bagh</Link></li>
              <li><Link href="/locations/civil-lines" className="hover:text-brass">Civil Lines</Link></li>
              <li><Link href="/locations/west-delhi" className="hover:text-brass">West Delhi</Link></li>
              <li><Link href="/locations/punjabi-bagh" className="hover:text-brass">Punjabi Bagh</Link></li>
              <li><Link href="/locations/paschim-vihar" className="hover:text-brass">Paschim Vihar</Link></li>
              <li><Link href="/locations/gurgaon" className="hover:text-brass">Gurugram (Gurgaon)</Link></li>
              <li><Link href="/locations/noida" className="hover:text-brass">Noida (NCR)</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-semibold tracking-wider text-brass uppercase">
              Guides &amp; Studio
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              <li><Link href="/#projects" className="hover:text-brass">Our Projects</Link></li>
              <li><Link href="/#estimator" className="hover:text-brass">Cost Estimator</Link></li>
              <li><Link href="/#materials" className="hover:text-brass">Materials Matrix</Link></li>
              <li><Link href="/guides/3bhk-interior-design-cost-delhi-2026" className="hover:text-brass">3BHK Cost Guide</Link></li>
              <li><Link href="/guides/best-exterior-facade-materials-delhi-weather" className="hover:text-brass">ACP vs HPL Guide</Link></li>
              <li><Link href="/guides/hdhmr-vs-plywood" className="hover:text-brass">HDHMR vs Plywood</Link></li>
              <li><Link href="/guides" className="hover:text-brass">All Cost Guides</Link></li>
              <li><Link href="/contact" className="hover:text-brass">Contact Us</Link></li>
              <li><Link href="/privacy" className="hover:text-brass">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brass">Terms</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-brass">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-offwhite/10 pt-5 text-xs text-offwhite/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Interior &amp; Exterior
            Design Studio, North Delhi.
          </p>
          <p>
            Call:{" "}
            <a href={BRAND.phoneHref} className="text-brass hover:underline">
              {BRAND.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
