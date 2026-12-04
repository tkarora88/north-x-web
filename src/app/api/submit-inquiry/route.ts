import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/storage";

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const clientName = String(body.clientName ?? "").trim();
    const rawPhone = String(body.phoneNumber ?? "").replace(/\D/g, "").slice(-10);
    const projectLocality = String(body.projectLocality ?? "").trim();
    const inquiryType = String(body.inquiryType ?? "With-Material Turnkey Construction").trim();
    const propertySize = String(body.propertySize ?? "3BHK").trim();
    const budgetTier = String(body.budgetTier ?? "₹20–40L").trim();
    const timelineToStart = String(body.timelineToStart ?? "Within 30 Days").trim();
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

    if (!INDIAN_PHONE_REGEX.test(rawPhone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (projectLocality.length < 2) {
      return NextResponse.json(
        { error: "Please specify your North Delhi locality or site address." },
        { status: 400 }
      );
    }

    const { syncedToSheets, whatsappAlertSent } = await saveLead({
      timestamp: new Date().toISOString(),
      leadSource,
      clientName,
      phoneNumber: `+91 ${rawPhone}`,
      projectLocality,
      inquiryType,
      propertySize,
      budgetTier,
      timelineToStart,
      leadStatus: "New Lead",
    });

    return NextResponse.json({
      success: true,
      syncedToSheets,
      whatsappAlertSent,
      message: "Inquiry logged. Our Delhi NCR project lead will reach out shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry payload." },
      { status: 400 }
    );
  }
}
