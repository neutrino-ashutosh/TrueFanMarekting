import "server-only";
import type { LeadInput } from "./lead-schema";

/** Stores a lead in Supabase using the server-only service role key. */
export async function saveLead(lead: LeadInput): Promise<void> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new ConfigError("Supabase is not configured");

  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      // Authorization: `Bearer ${key}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: lead.name,
      company: lead.company,
      mobile: `+91${lead.mobile}`,
      email: lead.email || null,
      revenue: lead.revenue || null,
      consent: true,
      source_page: lead.sourcePage ?? null,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase insert failed (${res.status}): ${detail.slice(0, 300)}`);
  }
}

/** Optional email alert through Resend. Never blocks or fails the lead. */
export async function notifyByEmail(lead: LeadInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL ?? "onboarding@resend.dev",
        to,
        subject: `New AI ad enquiry: ${lead.company}`,
        text: [
          `Name: ${lead.name}`,
          `Company: ${lead.company}`,
          `Mobile: +91${lead.mobile}`,
          `Email: ${lead.email || "-"}`,
          `Revenue: ${lead.revenue || "-"}`,
          `Page: ${lead.sourcePage || "-"}`,
        ].join("\n"),
      }),
    });
  } catch (err) {
    console.error("Lead email failed", err);
  }
}

export class ConfigError extends Error {}
