"use client";

import { useState } from "react";
import { Lock, RefreshCw } from "lucide-react";

interface AnalyticsSummary {
  uniqueSessions: number;
  pageViews: number;
  estimatorRuns: number;
  chatStarts: number;
  totalLeads: number;
  conversionRate: number;
}

interface LeadRow {
  timestamp: string;
  leadSource: string;
  clientName: string;
  phoneNumber: string;
  projectLocality: string;
  inquiryType: string;
  propertySize: string;
  budgetTier: string;
  timelineToStart: string;
  leadStatus: string;
}

interface DashboardData {
  summary: AnalyticsSummary;
  localityBreakdown: Record<string, number>;
  recentLeads: LeadRow[];
}

export default function AdminAnalyticsPage() {
  const [adminKey, setAdminKey] = useState("");
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadDashboard(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/analytics", {
        headers: { "x-admin-key": adminKey },
        cache: "no-store",
      });
      const isJson = res.headers.get("content-type")?.includes("application/json");
      if (!res.ok || !isJson) {
        setError("Invalid admin passkey.");
        setData(null);
      } else {
        setData(await res.json());
      }
    } catch {
      setError("Failed to fetch analytics.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-offwhite px-4 py-12 text-charcoal sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/15 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-widest text-brass-dark uppercase">
              North-X Private Telemetry
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold">
              Admin Visitor &amp; Lead Analytics
            </h1>
          </div>
          {data && (
            <button
              type="button"
              onClick={() => loadDashboard()}
              className="inline-flex items-center gap-2 rounded-sm border border-charcoal/20 bg-white px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
          )}
        </div>

        {!data ? (
          <form
            onSubmit={loadDashboard}
            className="mx-auto mt-16 max-w-md rounded-sm border border-charcoal/15 bg-white p-8 shadow-sm"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-brass-dark uppercase">
              <Lock className="h-4 w-4" />
              Admin Authentication Required
            </div>
            <p className="mt-2 text-xs text-charcoal/70">
              Enter your private admin passkey to inspect visitor sessions,
              locality engagement, and captured leads.
            </p>
            <input
              type="password"
              required
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Admin passkey"
              className="mt-4 w-full rounded-sm border border-charcoal/20 px-3.5 py-2.5 text-sm focus:border-brass focus:outline-none"
            />
            {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-sm bg-charcoal py-3 text-xs font-semibold tracking-wider text-offwhite uppercase hover:bg-brass hover:text-charcoal"
            >
              {loading ? "Verifying..." : "Unlock Analytics"}
            </button>
          </form>
        ) : (
          <div className="mt-8 space-y-8">
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Unique Sessions", value: data.summary.uniqueSessions },
                { label: "Page Views", value: data.summary.pageViews },
                { label: "Estimator Runs", value: data.summary.estimatorRuns },
                { label: "Chat Starts", value: data.summary.chatStarts },
                { label: "Total Leads", value: data.summary.totalLeads },
                { label: "Conversion %", value: `${data.summary.conversionRate}%` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-sm border border-charcoal/10 bg-white p-4"
                >
                  <p className="text-[11px] font-medium text-charcoal/60 uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-charcoal">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-sm border border-charcoal/10 bg-white p-6">
              <h2 className="font-serif text-xl font-semibold">
                North Delhi Locality Engagement
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {Object.entries(data.localityBreakdown).length === 0 ? (
                  <p className="text-xs text-charcoal/60">No locality events logged yet.</p>
                ) : (
                  Object.entries(data.localityBreakdown).map(([loc, count]) => (
                    <span
                      key={loc}
                      className="rounded-sm border border-charcoal/15 bg-offwhite px-3 py-1.5 text-xs font-medium"
                    >
                      {loc}: <strong>{count}</strong>
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="overflow-x-auto rounded-sm border border-charcoal/10 bg-white">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="bg-charcoal text-offwhite">
                  <tr>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Source</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Locality</th>
                    <th className="px-4 py-3">Scope / Size</th>
                    <th className="px-4 py-3">Budget</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10">
                  {data.recentLeads.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-6 text-center text-charcoal/60">
                        No leads submitted yet.
                      </td>
                    </tr>
                  ) : (
                    data.recentLeads.map((lead, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-charcoal/70">
                          {new Date(lead.timestamp).toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3 font-semibold">{lead.leadSource}</td>
                        <td className="px-4 py-3">{lead.clientName}</td>
                        <td className="px-4 py-3">{lead.phoneNumber}</td>
                        <td className="px-4 py-3">{lead.projectLocality}</td>
                        <td className="px-4 py-3">
                          {lead.inquiryType} ({lead.propertySize})
                        </td>
                        <td className="px-4 py-3">{lead.budgetTier}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
