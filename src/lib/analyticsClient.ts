"use client";

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  const key = "northx_session_id";
  let id = window.sessionStorage.getItem(key);
  if (!id) {
    id = `nx_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(key, id);
  }
  return id;
}

type GtagWindow = Window & {
  gtag?: (
    command: "event" | "config" | "js",
    target: string,
    params?: Record<string, unknown>
  ) => void;
};

export function trackConversionClick(channel: "call" | "whatsapp" | "quote") {
  if (typeof window === "undefined") return;
  try {
    (window as GtagWindow).gtag?.("event", `cta_${channel}_click`, {
      page_path: window.location.pathname,
      transport_type: "beacon",
    });
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        sessionId: getOrCreateSessionId(),
        eventType: "pageview",
        path: `${window.location.pathname}#cta_${channel}`,
      }),
    }).catch(() => {});
  } catch {
    // Silent failure for background analytics
  }
}

export async function trackEvent(
  eventType:
    | "pageview"
    | "locality_view"
    | "estimator_calc"
    | "lead_submitted"
    | "chat_started",
  extra?: { locality?: string }
) {
  if (typeof window === "undefined") return;
  try {
    (window as GtagWindow).gtag?.("event", eventType, {
      page_path: window.location.pathname,
      ...(extra?.locality ? { locality: extra.locality } : {}),
    });
    const params = new URLSearchParams(window.location.search);
    await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: getOrCreateSessionId(),
        eventType,
        path: window.location.pathname,
        locality: extra?.locality,
        utmSource: params.get("utm_source") ?? undefined,
        utmKeyword: params.get("utm_term") ?? params.get("q") ?? undefined,
      }),
    });
  } catch {
    // Silent failure for background analytics
  }
}
