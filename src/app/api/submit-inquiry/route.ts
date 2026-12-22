import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/storage";

function normalizePhone(input: unknown): string | null {
  let digits = String(input ?? "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return /^\d{10}$/.test(digits) ? digits : null;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Unable to parse inquiry payload." },
      { status: 400 }
    );
  }

  try {
    const clientName = String(body.clientName ?? "").trim();
    const rawPhone = normalizePhone(body.phoneNumber);
    const projectLocality = String(body.projectLocality ?? "").trim();
    const inquiryType = String(body.inquiryType ?? "With-Material Turnkey Construction").trim();
    const serviceRequired = String(body.serviceRequired ?? inquiryType).trim();
    const propertySize = String(body.propertySize ?? "3BHK").trim();
    const budgetTier = String(body.budgetTier ?? "₹3–5 lakh").trim();
    const timelineToStart = String(body.timelineToStart ?? "Within 30 Days").trim();
    const projectDescription = String(body.projectDescription ?? "").trim();
    const leadSource =
      body.leadSource === "Chatbot" || body.leadSource === "Calculator"
        ? body.leadSource
        : "Form";

    if (clientName.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid client name." },
        { status: 400 }
      );
    }

    if (!rawPhone) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (projectLocality.length < 2) {
      return NextResponse.json(
        { error: "Please specify your North Delhi locality or site address." },
        { status: 400 }
      );
    }

    const { syncedToSheets, whatsappAlertSent, syncedToMarketingOs } = await saveLead({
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

    return NextResponse.json({
      success: true,
      syncedToSheets,
      whatsappAlertSent,
      syncedToMarketingOs,
      message: "Inquiry logged. Our Delhi NCR project lead will reach out shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to save inquiry right now. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
