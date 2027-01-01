import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAnalyticsEvents, getLeads } from "@/lib/storage";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, private",
  Pragma: "no-cache",
};

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_ANALYTICS_KEY?.trim();
  if (!expected || expected.length < 32) {
    return false;
  }
  const provided = req.headers.get("x-admin-key");
  if (!provided) return false;

  const expectedHash = crypto.createHash("sha256").update(expected, "utf8").digest();
  const providedHash = crypto.createHash("sha256").update(provided, "utf8").digest();
  return crypto.timingSafeEqual(expectedHash, providedHash);
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const [events, leads] = await Promise.all([getAnalyticsEvents(), getLeads()]);

  const uniqueSessions = new Set(events.map((e) => e.sessionId)).size;
  const pageViews = events.filter((e) => e.eventType === "pageview").length;
  const estimatorRuns = events.filter((e) => e.eventType === "estimator_calc").length;
  const chatStarts = events.filter((e) => e.eventType === "chat_started").length;

  const localityCounts = new Map<string, number>();
  for (const event of events) {
    if (event.locality && event.locality !== "__proto__" && event.locality !== "constructor") {
      localityCounts.set(event.locality, (localityCounts.get(event.locality) ?? 0) + 1);
    }
  }
  const localityBreakdown = Object.fromEntries(localityCounts);

  const conversionRate =
    uniqueSessions > 0 ? Number(((leads.length / uniqueSessions) * 100).toFixed(1)) : 0;

  return NextResponse.json(
    {
      summary: {
        uniqueSessions,
        pageViews,
        estimatorRuns,
        chatStarts,
        totalLeads: leads.length,
        conversionRate,
      },
      localityBreakdown,
      recentLeads: leads.slice(0, 25),
    },
    { headers: NO_STORE_HEADERS }
  );
}
