import { NextRequest, NextResponse } from "next/server";
import { saveAnalyticsEvent } from "@/lib/storage";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const eventType = body.eventType;
    const validEvents = new Set([
      "pageview",
      "locality_view",
      "estimator_calc",
      "lead_submitted",
      "chat_started",
    ]);

    if (!validEvents.has(eventType)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    await saveAnalyticsEvent({
      timestamp: new Date().toISOString(),
      sessionId: String(body.sessionId ?? "anon").slice(0, 64),
      eventType,
      path: String(body.path ?? "/").slice(0, 120),
      locality: body.locality ? String(body.locality).slice(0, 64) : undefined,
      utmSource: body.utmSource ? String(body.utmSource).slice(0, 64) : undefined,
      utmKeyword: body.utmKeyword ? String(body.utmKeyword).slice(0, 120) : undefined,
      referrer: req.headers.get("referer") ?? undefined,
      userAgent: req.headers.get("user-agent")?.slice(0, 180) ?? undefined,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
