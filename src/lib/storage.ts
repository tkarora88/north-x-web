import { promises as fs } from "fs";
import os from "os";
import path from "path";

export interface LeadRecord {
  timestamp: string;
  leadSource: "Form" | "Chatbot" | "Calculator";
  clientName: string;
  phoneNumber: string;
  projectLocality: string;
  inquiryType: string;
  serviceRequired?: string;
  propertySize: string;
  budgetTier: string;
  timelineToStart: string;
  projectDescription?: string;
  leadStatus: string;
  notes?: string;
}

export interface AnalyticsEvent {
  timestamp: string;
  sessionId: string;
  eventType: "pageview" | "locality_view" | "estimator_calc" | "lead_submitted" | "chat_started";
  path: string;
  locality?: string;
  utmSource?: string;
  utmKeyword?: string;
  referrer?: string;
  userAgent?: string;
}

const PRIMARY_DATA_DIR = path.join(process.cwd(), ".data");
const FALLBACK_DATA_DIR = path.join(os.tmpdir(), "north-x-data");

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function appendJsonArray<T>(fileName: string, entry: T, maxItems = 1000) {
  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      const filePath = path.join(dir, fileName);
      const existing = await readJsonArray<T>(filePath);
      existing.unshift(entry);
      await fs.writeFile(
        filePath,
        JSON.stringify(existing.slice(0, maxItems), null, 2),
        "utf8"
      );
      return true;
    } catch {
      // Try next writable directory (e.g. /tmp fallback on read-only serverless)
    }
  }
  return false;
}

async function readDataFile<T>(fileName: string): Promise<T[]> {
  const primary = await readJsonArray<T>(path.join(PRIMARY_DATA_DIR, fileName));
  if (primary.length > 0) return primary;
  return readJsonArray<T>(path.join(FALLBACK_DATA_DIR, fileName));
}

export async function forwardToGoogleSheets(
  sheetTab: "Leads" | "Visitor Analytics",
  payload: Record<string, unknown>
): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) return false;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sheetTab, ...payload }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendWhatsAppAlert(lead: LeadRecord): Promise<boolean> {
  const message = [
    `*New North-X Lead (${lead.leadSource})*`,
    `Name: ${lead.clientName}`,
    `Phone: ${lead.phoneNumber}`,
    `Locality: ${lead.projectLocality}`,
    `Scope: ${lead.inquiryType}`,
    `Size: ${lead.propertySize}`,
    `Budget: ${lead.budgetTier}`,
    `Timeline: ${lead.timelineToStart}`,
  ].join("\n");

  const callmebotKey = process.env.CALLMEBOT_API_KEY;
  const targetPhone = process.env.WHATSAPP_NOTIFY_PHONE || "917011392986";
  let sent = false;

  if (callmebotKey) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        targetPhone
      )}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(callmebotKey)}`;
      const res = await fetch(url, { method: "GET" });
      if (res.ok) sent = true;
    } catch {
      // Non-fatal; local/Sheets logging continues
    }
  }

  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: targetPhone, message, lead }),
      });
      if (res.ok) sent = true;
    } catch {
      // Non-fatal
    }
  }

  return sent;
}

export async function forwardToMarketingOs(lead: LeadRecord): Promise<boolean> {
  const baseUrl = process.env.NORTHX_MARKETING_OS_URL;
  if (!baseUrl) return false;
  const endpoint = `${baseUrl.replace(/\/+$/, "")}/api/webhooks/leads`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.NORTHX_WEBHOOK_SECRET
          ? { "x-northx-secret": process.env.NORTHX_WEBHOOK_SECRET }
          : {}),
      },
      signal: AbortSignal.timeout(4000),
      body: JSON.stringify(lead),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function saveLead(
  lead: LeadRecord
): Promise<{ syncedToSheets: boolean; whatsappAlertSent: boolean; syncedToMarketingOs: boolean }> {
  await appendJsonArray("inquiries.json", lead);
  const [syncedToSheets, whatsappAlertSent, syncedToMarketingOs] = await Promise.all([
    forwardToGoogleSheets("Leads", {
      Timestamp: lead.timestamp,
      "Lead Source": lead.leadSource,
      "Client Name": lead.clientName,
      "Phone Number": lead.phoneNumber,
      "Project Locality / Address": lead.projectLocality,
      "Inquiry Type": lead.inquiryType,
      "Property Size": lead.propertySize,
      "Budget Tier": lead.budgetTier,
      "Timeline to Start": lead.timelineToStart,
      "Lead Status": lead.leadStatus,
    }),
    sendWhatsAppAlert(lead),
    forwardToMarketingOs(lead),
  ]);
  return { syncedToSheets, whatsappAlertSent, syncedToMarketingOs };
}

export async function getLeads(): Promise<LeadRecord[]> {
  return readDataFile<LeadRecord>("inquiries.json");
}

export async function saveAnalyticsEvent(event: AnalyticsEvent) {
  await appendJsonArray("analytics.json", event, 5000);
  await forwardToGoogleSheets("Visitor Analytics", {
    Timestamp: event.timestamp,
    "Session ID": event.sessionId,
    "Event Type": event.eventType,
    Path: event.path,
    Locality: event.locality ?? "",
    "UTM Source": event.utmSource ?? "",
    "Search Keyword": event.utmKeyword ?? "",
  });
}

export async function getAnalyticsEvents(): Promise<AnalyticsEvent[]> {
  return readDataFile<AnalyticsEvent>("analytics.json");
}
