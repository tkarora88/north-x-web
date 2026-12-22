"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BRAND } from "@/data/northx";

const NAV_LINKS = [
  { label: "Profile", href: "/#company-profile" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Cost Estimator", href: "/#estimator" },
  { label: "Guides", href: "/guides" },
  { label: "North Delhi Sites", href: "/#localities" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-charcoal/70 bg-gradient-to-b from-white/[0.06] via-transparent to-black/20 shadow-[0_4px_24px_rgba(0,0,0,0.28)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/25 bg-white/95 p-0.5 shadow-sm transition group-hover:border-brass">
            <Image
              src="/images/logo.png"
              alt="North-X Exterior and Interior Logo"
              width={40}
              height={40}
              priority
              className="h-full w-full object-contain"
            />
          </div>
          <div className="border-l border-brass/50 pl-3">
            <p className="whitespace-nowrap font-serif text-xl font-bold tracking-[0.14em] text-offwhite uppercase leading-none sm:text-2xl">
              NORTH<span className="text-brass">-X</span>
            </p>
            <p className="mt-1 whitespace-nowrap text-[10px] font-semibold tracking-[0.18em] text-offwhite/75 uppercase">
              Interior · Exterior · Turnkey
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs font-medium tracking-wider text-offwhite/85 uppercase transition-colors hover:text-brass"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <Link
            href="/contact"
            className="glass-btn whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-offwhite uppercase hover:border-brass hover:bg-white/20 hover:text-brass"
          >
            Contact Us
          </Link>
          <Link
            href="/#inquiry-form"
            className="glass-btn whitespace-nowrap rounded-full border border-[#F2D59B]/60 bg-brass/90 px-5 py-2 text-xs font-semibold tracking-wider text-charcoal uppercase hover:bg-offwhite/95"
          >
            Get Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2 text-offwhite lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/15 bg-black/85 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-offwhite/90 hover:text-brass"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={BRAND.phoneHref}
              onClick={() => setOpen(false)}
              className="glass-btn mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-center text-xs font-semibold tracking-wider text-offwhite uppercase"
            >
              <Phone className="h-3.5 w-3.5 text-brass" />
              Call {BRAND.phoneDisplay}
            </a>
            <Link
              href="/#inquiry-form"
              onClick={() => setOpen(false)}
              className="glass-btn rounded-full border border-[#F2D59B]/60 bg-brass/90 px-4 py-2.5 text-center text-xs font-semibold tracking-wider text-charcoal uppercase"
            >
              Get With-Material Estimate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
