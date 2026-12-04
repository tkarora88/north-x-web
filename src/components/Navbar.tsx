"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BRAND } from "@/data/northx";

const NAV_LINKS = [
  { label: "Profile", href: "#company-profile" },
  { label: "Services", href: "#services" },
  { label: "Cost Estimator", href: "#estimator" },
  { label: "Materials", href: "#materials" },
  { label: "North Delhi Sites", href: "#localities" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-offwhite/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-sm border border-charcoal/15 bg-white p-0.5 shadow-sm transition group-hover:border-brass">
            <img
              src="/images/logo.png"
              alt="North-X Interior Exterior Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="border-l border-brass/50 pl-3.5">
            <p className="font-serif text-2xl font-bold tracking-[0.15em] text-charcoal uppercase leading-none">
              NORTH<span className="text-brass-dark">-X</span>
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-charcoal/70 uppercase">
              Interior · Exterior · Turnkey
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wider text-charcoal/80 uppercase transition-colors hover:text-brass-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm border border-charcoal/20 px-3.5 py-2 text-xs font-medium text-charcoal transition hover:border-charcoal"
          >
            <Phone className="h-3.5 w-3.5 text-brass-dark" />
            {BRAND.phoneDisplay}
          </a>
          <a
            href="#inquiry-form"
            className="rounded-sm bg-charcoal px-4 py-2 text-xs font-semibold tracking-wider text-offwhite uppercase transition hover:bg-brass hover:text-charcoal"
          >
            Get Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-sm p-2 text-charcoal lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-charcoal/10 bg-offwhite px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-charcoal/85"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#inquiry-form"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm bg-charcoal px-4 py-2.5 text-center text-xs font-semibold tracking-wider text-offwhite uppercase"
            >
              Get With-Material Estimate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
