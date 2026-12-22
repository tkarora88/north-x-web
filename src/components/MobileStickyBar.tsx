"use client";

import { FileText, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/data/northx";
import { trackConversionClick } from "@/lib/analyticsClient";

export default function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    BRAND.whatsappMessage
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/15 bg-charcoal/85 text-offwhite shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_-8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md sm:hidden">
      <a
        href={BRAND.phoneHref}
        onClick={() => trackConversionClick("call")}
        className="flex items-center justify-center gap-1.5 border-r border-white/15 py-3.5 text-xs font-semibold transition-colors active:bg-white/10"
      >
        <Phone className="h-4 w-4 text-brass" />
        Call
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversionClick("whatsapp")}
        className="flex items-center justify-center gap-1.5 border-r border-white/15 py-3.5 text-xs font-semibold transition-colors active:bg-white/10"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" />
        WhatsApp
      </a>
      <a
        href="#inquiry-form"
        onClick={() => trackConversionClick("quote")}
        className="flex items-center justify-center gap-1.5 bg-brass/95 py-3.5 text-xs font-semibold text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-colors active:bg-brass"
      >
        <FileText className="h-4 w-4" />
        Get Quote
      </a>
    </div>
  );
}
