import { NextRequest, NextResponse } from "next/server";
import { getAnalyticsEvents, getLeads } from "@/lib/storage";

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_ANALYTICS_KEY || "northx-admin-2026";
  const provided = req.headers.get("x-admin-key");
  return Boolean(provided && provided === expected);
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [events, leads] = await Promise.all([getAnalyticsEvents(), getLeads()]);

  const uniqueSessions = new Set(events.map((e) => e.sessionId)).size;
  const pageViews = events.filter((e) => e.eventType === "pageview").length;
  const estimatorRuns = events.filter((e) => e.eventType === "estimator_calc").length;
  const chatStarts = events.filter((e) => e.eventType === "chat_started").length;

  const localityBreakdown: Record<string, number> = {};
  for (const event of events) {
    if (event.locality) {
      localityBreakdown[event.locality] = (localityBreakdown[event.locality] ?? 0) + 1;
    }
  }

  const conversionRate =
    uniqueSessions > 0 ? Number(((leads.length / uniqueSessions) * 100).toFixed(1)) : 0;

  return NextResponse.json({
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
    recentEvents: events.slice(0, 40),
  });
}
