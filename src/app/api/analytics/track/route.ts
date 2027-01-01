import { NextRequest, NextResponse } from "next/server";
import { isSameOriginRequest, readBoundedJson } from "@/lib/requestSecurity";
import { AnalyticsEventType, saveAnalyticsEvent } from "@/lib/storage";

const VALID_EVENTS = new Set<AnalyticsEventType>([
  "pageview",
  "locality_view",
  "estimator_calc",
  "lead_submitted",
  "chat_started",
  "cta_click",
]);

function sanitizeReferrer(raw: string | null): string | undefined {
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    return `${parsed.origin}${parsed.pathname}`.slice(0, 256);
  } catch {
    return undefined;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const parsed = await readBoundedJson(req, 2048);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false }, { status: parsed.status });
  }

  const body = parsed.data;
  const eventType = typeof body.eventType === "string" ? (body.eventType as AnalyticsEventType) : null;
  if (!eventType || !VALID_EVENTS.has(eventType)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const rawPath = typeof body.path === "string" ? body.path.trim() : "/";
  const safePath = rawPath.startsWith("/") ? rawPath.slice(0, 120) : "/";

  try {
    await saveAnalyticsEvent({
      timestamp: new Date().toISOString(),
      sessionId: typeof body.sessionId === "string" ? body.sessionId.slice(0, 64) : "anon",
      eventType,
      path: safePath,
      locality: typeof body.locality === "string" ? body.locality.trim().slice(0, 64) : undefined,
      utmSource: typeof body.utmSource === "string" ? body.utmSource.trim().slice(0, 64) : undefined,
      utmKeyword: typeof body.utmKeyword === "string" ? body.utmKeyword.trim().slice(0, 120) : undefined,
      referrer: sanitizeReferrer(req.headers.get("referer")),
      userAgent: req.headers.get("user-agent")?.slice(0, 180) ?? undefined,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
