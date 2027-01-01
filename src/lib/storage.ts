import { promises as fs } from "fs";
import os from "os";
import path from "path";

export type LeadSource = "Form" | "Chatbot" | "Calculator" | "WhatsApp Estimator";

export interface LeadRecord {
  timestamp: string;
  leadSource: LeadSource;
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

export type AnalyticsEventType =
  | "pageview"
  | "locality_view"
  | "estimator_calc"
  | "lead_submitted"
  | "chat_started"
  | "cta_click";

export interface AnalyticsEvent {
  timestamp: string;
  sessionId: string;
  eventType: AnalyticsEventType;
  path: string;
  locality?: string;
  utmSource?: string;
  utmKeyword?: string;
  referrer?: string;
  userAgent?: string;
}

const PRIMARY_DATA_DIR = path.join(process.cwd(), ".data");
const FALLBACK_DATA_DIR = path.join(os.tmpdir(), "north-x-data");

// In-process queue prevents overlapping read-modify-write corruption on local dev JSON stores
let fileWriteQueue: Promise<unknown> = Promise.resolve();

function sanitizeSpreadsheetCell(value: unknown): string {
  const str = String(value ?? "").replace(/\r?\n/g, " ");
  if (/^[=+\-@\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

function sanitizeSingleLine(value: unknown): string {
  return String(value ?? "").replace(/[\r\n\u0000-\u001f\u007f]/g, " ").trim();
}

function parseSafeHttpsUrl(raw: string | undefined, requiredHostname?: string): URL | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:") return null;
    if (requiredHostname && parsed.hostname.toLowerCase() !== requiredHostname.toLowerCase()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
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

async function appendJsonArray<T>(fileName: string, entry: T, maxItems = 1000): Promise<boolean> {
  const runWrite = async (): Promise<boolean> => {
    for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
      const tmpPath = path.join(dir, `${fileName}.${process.pid}.${Date.now()}.tmp`);
      try {
        await fs.mkdir(dir, { recursive: true });
        const filePath = path.join(dir, fileName);
        const existing = await readJsonArray<T>(filePath);
        existing.unshift(entry);
        await fs.writeFile(
          tmpPath,
          JSON.stringify(existing.slice(0, maxItems), null, 2),
          "utf8"
        );
        await fs.rename(tmpPath, filePath);
        return true;
      } catch {
        await fs.unlink(tmpPath).catch(() => {});
        // Try next writable directory (e.g. /tmp fallback on read-only serverless)
      }
    }
    return false;
  };

  const queued = fileWriteQueue.then(runWrite, runWrite);
  fileWriteQueue = queued.catch(() => {});
  return queued;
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
  const safeUrl = parseSafeHttpsUrl(process.env.GOOGLE_SHEETS_WEBHOOK_URL, "script.google.com");
  if (!safeUrl) return false;

  const sanitizedPayload: Record<string, string> = {};
  for (const [key, value] of Object.entries(payload)) {
    sanitizedPayload[key] = sanitizeSpreadsheetCell(value);
  }

  try {
    const res = await fetch(safeUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
      body: JSON.stringify({ sheetTab, ...sanitizedPayload }),
    });
    if (!res.ok) {
      console.error("Sheets sync failed with status:", res.status);
      return false;
    }
    return true;
  } catch {
    console.error("Sheets sync request error");
    return false;
  }
}

export async function sendWhatsAppAlert(lead: LeadRecord): Promise<{ configured: boolean; sent: boolean }> {
  const message = [
    `*New North-X Lead (${sanitizeSingleLine(lead.leadSource)})*`,
    `Name: ${sanitizeSingleLine(lead.clientName)}`,
    `Phone: ${sanitizeSingleLine(lead.phoneNumber)}`,
    `Locality: ${sanitizeSingleLine(lead.projectLocality)}`,
    `Scope: ${sanitizeSingleLine(lead.inquiryType)}`,
    `Size: ${sanitizeSingleLine(lead.propertySize)}`,
    `Budget: ${sanitizeSingleLine(lead.budgetTier)}`,
    `Timeline: ${sanitizeSingleLine(lead.timelineToStart)}`,
  ].join("\n");

  const callmebotKey = process.env.CALLMEBOT_API_KEY?.trim();
  const targetPhone = sanitizeSingleLine(process.env.WHATSAPP_NOTIFY_PHONE || "917011392986");
  const webhookUrl = parseSafeHttpsUrl(process.env.WHATSAPP_WEBHOOK_URL);

  let configured = false;
  let sent = false;

  if (callmebotKey) {
    configured = true;
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        targetPhone
      )}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(callmebotKey)}`;
      const res = await fetch(url, {
        method: "GET",
        redirect: "error",
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        sent = true;
      } else {
        console.error("CallMeBot alert failed with status:", res.status);
      }
    } catch {
      console.error("CallMeBot alert request error");
    }
  }

  if (webhookUrl) {
    configured = true;
    try {
      const res = await fetch(webhookUrl.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "error",
        signal: AbortSignal.timeout(4000),
        body: JSON.stringify({ to: targetPhone, message, lead }),
      });
      if (res.ok) {
        sent = true;
      } else {
        console.error("WhatsApp webhook alert failed with status:", res.status);
      }
    } catch {
      console.error("WhatsApp webhook request error");
    }
  }

  return { configured, sent };
}

export async function forwardToMarketingOs(lead: LeadRecord): Promise<{ configured: boolean; sent: boolean }> {
  const safeBaseUrl = parseSafeHttpsUrl(process.env.NORTHX_MARKETING_OS_URL);
  if (!safeBaseUrl) return { configured: false, sent: false };

  const webhookSecret = process.env.NORTHX_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    console.error("Marketing OS webhook skipped: missing NORTHX_WEBHOOK_SECRET");
    return { configured: true, sent: false };
  }

  const endpoint = `${safeBaseUrl.toString().replace(/\/+$/, "")}/api/webhooks/leads`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-northx-secret": webhookSecret,
      },
      redirect: "error",
      signal: AbortSignal.timeout(4000),
      body: JSON.stringify(lead),
    });
    if (!res.ok) {
      console.error("Marketing OS webhook failed with status:", res.status);
      return { configured: true, sent: false };
    }
    return { configured: true, sent: true };
  } catch {
    console.error("Marketing OS webhook request error");
    return { configured: true, sent: false };
  }
}

export async function saveLead(lead: LeadRecord): Promise<{
  configuredSinks: number;
  syncedToSheets: boolean;
  whatsappAlertSent: boolean;
  syncedToMarketingOs: boolean;
}> {
  await appendJsonArray("inquiries.json", lead);

  const sheetsConfigured = Boolean(
    parseSafeHttpsUrl(process.env.GOOGLE_SHEETS_WEBHOOK_URL, "script.google.com")
  );
  const [syncedToSheets, whatsappResult, marketingOsResult] = await Promise.all([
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

  const configuredSinks =
    (sheetsConfigured ? 1 : 0) +
    (whatsappResult.configured ? 1 : 0) +
    (marketingOsResult.configured ? 1 : 0);

  return {
    configuredSinks,
    syncedToSheets,
    whatsappAlertSent: whatsappResult.sent,
    syncedToMarketingOs: marketingOsResult.sent,
  };
}

export async function getLeads(): Promise<LeadRecord[]> {
  return readDataFile<LeadRecord>("inquiries.json");
}

export async function saveAnalyticsEvent(event: AnalyticsEvent) {
  await appendJsonArray("analytics.json", event, 5000);
}

export async function getAnalyticsEvents(): Promise<AnalyticsEvent[]> {
  return readDataFile<AnalyticsEvent>("analytics.json");
}
