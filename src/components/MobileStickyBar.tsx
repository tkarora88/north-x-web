"use client";

import { FileText, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/data/northx";

export default function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    BRAND.whatsappMessage
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-charcoal/15 bg-charcoal text-offwhite shadow-lg sm:hidden">
      <a
        href={BRAND.phoneHref}
        className="flex items-center justify-center gap-1.5 border-r border-offwhite/10 py-3.5 text-xs font-semibold"
      >
        <Phone className="h-4 w-4 text-brass" />
        Call
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 border-r border-offwhite/10 py-3.5 text-xs font-semibold"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" />
        WhatsApp
      </a>
      <a
        href="#inquiry-form"
        className="flex items-center justify-center gap-1.5 bg-brass py-3.5 text-xs font-semibold text-charcoal"
      >
        <FileText className="h-4 w-4" />
        Get Quote
      </a>
    </div>
  );
}
