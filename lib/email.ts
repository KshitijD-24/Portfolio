import "server-only";
import type { ContactInput } from "./validation";

/**
 * Configurable, server-only email delivery. Keys are read from process.env
 * at request time and are never bundled into client code.
 */
export type SendResult = { ok: true; provider: string } | { ok: false; error: string; status: number };

export async function sendContactEmail(input: ContactInput): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const provider = process.env.CONTACT_PROVIDER || (apiKey ? "resend" : "console");

  if (provider === "console") {
    if (process.env.NODE_ENV === "production") {
      return { ok: false, status: 503, error: "The contact service is not configured yet. Please email me directly." };
    }
    console.info("[contact] (console provider — not sent)", input);
    return { ok: true, provider: "console" };
  }

  if (provider === "resend") {
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !to || !from) {
      return { ok: false, status: 503, error: "The contact service is not configured yet. Please email me directly." };
    }
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[Portfolio] ${input.subject}`,
        text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] resend error", res.status, await res.text().catch(() => ""));
      return { ok: false, status: 502, error: "Your message could not be delivered. Please try again or email me directly." };
    }
    return { ok: true, provider: "resend" };
  }

  return { ok: false, status: 500, error: `Unknown CONTACT_PROVIDER "${provider}".` };
}
