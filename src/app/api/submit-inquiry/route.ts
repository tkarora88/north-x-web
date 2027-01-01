import { NextRequest, NextResponse } from "next/server";
import { isSameOriginRequest, readBoundedJson } from "@/lib/requestSecurity";
import { LeadSource, saveLead } from "@/lib/storage";

const ALLOWED_SOURCES = new Set<LeadSource>([
  "Form",
  "Chatbot",
  "Calculator",
  "WhatsApp Estimator",
]);

function normalizePhone(input: unknown): string | null {
  if (typeof input !== "string" && typeof input !== "number") return null;
  let digits = String(input).replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function cleanString(input: unknown, maxLen: number, fallback = ""): string {
  if (typeof input !== "string") return fallback;
  return input.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const parsed = await readBoundedJson(req, 8192);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }

  const body = parsed.data;

  // Silent honeypot drop for automated spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      success: true,
      message: "Inquiry logged. Our Delhi NCR project lead will reach out shortly.",
    });
  }

  try {
    const clientName = cleanString(body.clientName, 80);
    const rawPhone = normalizePhone(body.phoneNumber);
    const projectLocality = cleanString(body.projectLocality, 160);
    const inquiryType = cleanString(body.inquiryType, 80, "With-Material Turnkey Construction");
    const serviceRequired = cleanString(body.serviceRequired, 100, inquiryType);
    const propertySize = cleanString(body.propertySize, 60, "3BHK");
    const budgetTier = cleanString(body.budgetTier, 60, "₹3–5 lakh");
    const timelineToStart = cleanString(body.timelineToStart, 60, "Within 30 Days");
    const projectDescription = cleanString(body.projectDescription, 1000);
    const rawSource = cleanString(body.leadSource, 40) as LeadSource;
    const leadSource: LeadSource = ALLOWED_SOURCES.has(rawSource) ? rawSource : "Form";

    if (clientName.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid client name." },
        { status: 400 }
      );
    }

    if (!rawPhone) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (projectLocality.length < 2) {
      return NextResponse.json(
        { error: "Please specify your Delhi NCR locality or site address." },
        { status: 400 }
      );
    }

    const { configuredSinks, syncedToSheets, whatsappAlertSent, syncedToMarketingOs } =
      await saveLead({
        timestamp: new Date().toISOString(),
        leadSource,
        clientName,
        phoneNumber: `+91 ${rawPhone}`,
        projectLocality,
        inquiryType,
        serviceRequired,
        propertySize,
        budgetTier,
        timelineToStart,
        projectDescription: projectDescription || undefined,
        leadStatus: "New Lead",
      });

    const isServerless = Boolean(process.env.VERCEL);
    const anySinkSucceeded = syncedToSheets || whatsappAlertSent || syncedToMarketingOs;
    if (isServerless && configuredSinks > 0 && !anySinkSucceeded) {
      return NextResponse.json(
        { error: "Unable to deliver inquiry right now. Please call or WhatsApp +91 70113 92986." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry logged. Our Delhi NCR project lead will reach out shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to save inquiry right now. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
