import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { ConfigError, notifyByEmail, saveLead } from "@/lib/leads";

// Best-effort limiter (per server instance). For stronger protection use Vercel's WAF rate limiting.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: a hidden field that only bots fill. Pretend success and drop it.
  if (typeof body === "object" && body !== null && "website" in body && (body as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid details." }, { status: 422 });
  }

  try {
    await saveLead(parsed.data);
  } catch (err) {
    console.error("Lead save failed", err);
    const status = err instanceof ConfigError ? 503 : 502;
    return NextResponse.json({ error: "We couldn’t save your details. Please call or WhatsApp us instead." }, { status });
  }

  await notifyByEmail(parsed.data);
  return NextResponse.json({ ok: true });
}
