"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analyticsClient";

export default function AnalyticsTracker() {
  useEffect(() => {
    trackEvent("pageview");
  }, []);

  return null;
}
