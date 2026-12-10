import { NextResponse } from "next/server";
import { normalise, validate } from "@/lib/audit";

// Receives a free audit request.
// Storage is not wired yet: requests are logged and, if AUDIT_WEBHOOK_URL is set,
// forwarded there (e.g. a Supabase function or an email relay). Nothing is sent to the
// business until the founder approves it.
const hits = new Map<string, number[]>();
const LIMIT = 5, WINDOW = 60 * 60 * 1000;

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) {
    return NextResponse.json({ ok: false, message: "Too many requests from this connection. Please try again in an hour." }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, message: "Something went wrong reading the form." }, { status: 400 }); }

  if (body.company_fax) return NextResponse.json({ ok: true }); // honeypot: pretend success for bots

  const data = normalise(body);
  const errors = validate(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const record = { ...data, receivedAt: new Date().toISOString(), source: "website" };
  const hook = process.env.AUDIT_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(record) });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } catch (err) {
      console.error("audit-request forward failed", err);
      return NextResponse.json({ ok: false, message: "We couldn't save your request. Please try again in a minute." }, { status: 502 });
    }
  } else {
    console.log("audit-request", JSON.stringify({ business: record.business, city: record.city, category: record.category, at: record.receivedAt }));
  }
  return NextResponse.json({ ok: true });
}
