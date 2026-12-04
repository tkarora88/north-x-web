import { promises as fs } from "fs";
import path from "path";

export interface LeadRecord {
  timestamp: string;
  leadSource: "Form" | "Chatbot" | "Calculator";
  clientName: string;
  phoneNumber: string;
  projectLocality: string;
  inquiryType: string;
  propertySize: string;
  budgetTier: string;
  timelineToStart: string;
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

const DATA_DIR = path.join(process.cwd(), ".data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
const ANALYTICS_FILE = path.join(DATA_DIR, "analytics.json");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function appendJsonArray<T>(filePath: string, entry: T, maxItems = 1000) {
  await ensureDataDir();
  const existing = await readJsonArray<T>(filePath);
  existing.unshift(entry);
  await fs.writeFile(filePath, JSON.stringify(existing.slice(0, maxItems), null, 2), "utf8");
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

export async function saveLead(
  lead: LeadRecord
): Promise<{ syncedToSheets: boolean; whatsappAlertSent: boolean }> {
  await appendJsonArray(INQUIRIES_FILE, lead);
  const [syncedToSheets, whatsappAlertSent] = await Promise.all([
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
  ]);
  return { syncedToSheets, whatsappAlertSent };
}

export async function getLeads(): Promise<LeadRecord[]> {
  return readJsonArray<LeadRecord>(INQUIRIES_FILE);
}

export async function saveAnalyticsEvent(event: AnalyticsEvent) {
  await appendJsonArray(ANALYTICS_FILE, event, 5000);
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
  return readJsonArray<AnalyticsEvent>(ANALYTICS_FILE);
}
