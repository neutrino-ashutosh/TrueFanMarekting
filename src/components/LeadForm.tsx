"use client";

import { useState, type FormEvent } from "react";
import { leadSchema } from "@/lib/lead-schema";
import { revenueBands, site } from "@/content/site";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "error"; message: string }
  | { kind: "done"; name: string; mobile: string };

export function LeadForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");

    const payload = {
      name: get("name"),
      company: get("company"),
      mobile: get("mobile"),
      email: get("email").trim(),
      revenue: get("revenue"),
      consent: data.get("consent") === "on",
      sourcePage: window.location.href.slice(0, 300),
      website: get("website"), // honeypot
    };

    const check = leadSchema.safeParse(payload);
    if (!check.success) {
      setState({ kind: "error", message: check.error.issues[0]?.message ?? "Please check your details." });
      return;
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(j?.error ?? "Something went wrong.");
      }
      setState({ kind: "done", name: payload.name.trim(), mobile: payload.mobile });
    } catch (err) {
      setState({
        kind: "error",
        message: err instanceof Error ? err.message : `Something went wrong. Please call or WhatsApp ${site.contact.phoneDisplay}.`,
      });
    }
  }

  if (state.kind === "done") {
    return (
      <div className="form-card" id="get-ad">
        <div className="thanks" role="status">
          <h2>Thanks, {state.name}!</h2>
          <p>We’ve got your details and will get in touch on +91 {state.mobile} soon.</p>
        </div>
      </div>
    );
  }

  const sending = state.kind === "sending";

  return (
    <form className="form-card" id="get-ad" onSubmit={onSubmit} noValidate>
      <h2>Get your AI ad today</h2>

      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="company">Your company name</label>
        <input id="company" name="company" autoComplete="organization" required />
      </div>
      <div className="field">
        <label htmlFor="mobile">Your mobile number</label>
        <div className="phone-in">
          <span>+91</span>
          <input id="mobile" name="mobile" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="email">Email <small>(optional)</small></label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="revenue">Annual revenue in INR <small>(optional)</small></label>
        <select id="revenue" name="revenue" defaultValue="">
          <option value="">Select</option>
          {revenueBands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      {/* Honeypot: hidden from people, irresistible to bots */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="consent" htmlFor="consent">
        <input id="consent" name="consent" type="checkbox" />
        <span>
          I agree to be contacted on WhatsApp, phone and email about my enquiry. Reply STOP any time to opt out. See the{" "}
          <a href={site.privacyUrl} target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
        </span>
      </label>

      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending..." : "Get my AI ad"}
      </button>
      <p className={`msg ${state.kind === "error" ? "err" : ""}`} role="status" aria-live="polite">
        {state.kind === "error" ? state.message : ""}
      </p>
    </form>
  );
}
