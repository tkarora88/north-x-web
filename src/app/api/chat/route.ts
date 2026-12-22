import { NextRequest, NextResponse } from "next/server";

const NORTH_X_CONTEXT = `You are the 24/7 Virtual Design Consultant for North-X Exterior and Interior (@north_xinteriors), headquartered in North Delhi and serving all of Delhi & NCR (North, South, West & East Delhi, Gurugram, Noida, Greater Noida, Faridabad, and Ghaziabad).
Key facts:
- Core focus: With-material turnkey home construction, bespoke residential interiors (2BHK, 3BHK, 4BHK, Builder Floors, Villas), and exterior facade design & execution (aluminum louvers, toughened roof glass railings, HPL/travertine cladding).
- Indicative rates: Interiors ₹1,450–₹3,100/sq.ft; Exterior facades ₹420–₹1,050/sq.ft; Full Turnkey ₹2,250–₹3,950/sq.ft.
- Approved material brands: UltraTech/Tata Tiscon, Century/Greenply BWP IS:710, Hettich/Hafele/Blum, Havells/Schneider, Jaquar/Kohler, Jindal aluminum & Saint-Gobain toughened glass.
- Timelines: Interiors 10–16 weeks; Exterior facade 6–10 weeks; Full turnkey 6–9 months.
- Branch: House No. 17, Priyadarshini Vihar, Bhama Shah Marg, In Front of Guru Harkishan Public School, Delhi — 110009 (Tue–Sun 10 AM–8 PM, Monday Closed; Call/WhatsApp +91 70113 92986).
Keep replies concise (2-4 sentences), consultative, and invite the homeowner to share their locality, property size, and phone number for a site visit or detailed BOQ.`;

function fallbackConsultantReply(message: string): string {
  const q = message.toLowerCase();
  if (q.includes("rate") || q.includes("cost") || q.includes("price") || q.includes("sq")) {
    return "Our with-material packages in North Delhi start at ₹1,450/sq.ft (Essential) to ₹3,100/sq.ft (Luxury) for interiors, ₹420–₹1,050/sq.ft for exterior facades, and ₹2,250–₹3,950/sq.ft for full turnkey construction. Share your locality and property size (e.g., 3BHK or Builder Floor) and I can prepare a tailored estimate.";
  }
  if (q.includes("material") || q.includes("ply") || q.includes("brand") || q.includes("hardware")) {
    return "Every with-material contract locks approved brands upfront in the BOQ: Century/Greenply BWP IS:710 plywood, Hettich/Hafele soft-close hardware, Jaquar/Kohler sanitaryware, Havells/Schneider electricals, and Jindal aluminum louvers with Saint-Gobain toughened glass.";
  }
  if (q.includes("exterior") || q.includes("facade") || q.includes("elevation") || q.includes("louver")) {
    return "For North Delhi builder floors and villas, we engineer weather-resistant facades using matte charcoal aluminum louvers, Fundermax HPL or travertine stone cladding, 12mm toughened roof glass railings, and IP65 LED elevation lighting—typically delivered in 6 to 10 weeks.";
  }
  if (q.includes("time") || q.includes("duration") || q.includes("long") || q.includes("visit")) {
    return "Residential interiors typically complete in 10–16 weeks, exterior facades in 6–10 weeks, and full turnkey builds in 6–9 months with milestone billing. We also host live site visits in Model Town, Pitampura, Rohini, and Ashok Vihar—drop your name, 10-digit number, and locality to schedule one!";
  }
  return "North-X Exterior and Interior specializes in with-material turnkey interiors and exterior facades across all of Delhi & NCR—including North, South, West & East Delhi, Gurugram, Noida, Faridabad, and Ghaziabad. Ask me about per-sq-ft rates, material brands, timelines, or share your locality & phone number to book a free site visit.";
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    const userText = String(message ?? "").trim();
    if (!userText) {
      return NextResponse.json({ reply: "How can I help with your North Delhi home project?" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: NORTH_X_CONTEXT }] },
              contents: [{ role: "user", parts: [{ text: userText }] }],
              generationConfig: { maxOutputTokens: 220, temperature: 0.4 },
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return NextResponse.json({ reply: text });
        }
      } catch {
        // Fall through to deterministic consultant response
      }
    }

    return NextResponse.json({ reply: fallbackConsultantReply(userText) });
  } catch {
    return NextResponse.json({
      reply:
        "Please share your North Delhi locality and project scope (Interior, Exterior, or Turnkey) and I will guide you with rates and timelines.",
    });
  }
}
