import "server-only";
import type { ContactInput } from "./validation";

export type SendResult = { ok: true; provider: string } | { ok: false; error: string; status: number };
const recipient = "kshitijdorage26@gmail.com";
const deliveryError = "Your message could not be delivered. Please try again or email kshitijdorage26@gmail.com directly.";

export function getContactProvider() {
  return process.env.CONTACT_PROVIDER || (process.env.RESEND_API_KEY ? "resend" : "formsubmit");
}

export function getBrowserDelivery(input: ContactInput) {
  return {
    url: "https://formsubmit.co/ajax/" + recipient,
    fields: { ...input, _replyto: input.email, _subject: "[Portfolio] " + input.subject, _template: "table", _url: "https://kshitijdorageportfolio.vercel.app/" },
  };
}

export async function sendContactEmail(input: ContactInput): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const provider = getContactProvider();
  if (provider === "console") {
    if (process.env.NODE_ENV === "production") return { ok: false, status: 503, error: deliveryError };
    console.info("[contact] (console provider — not sent)", input);
    return { ok: true, provider: "console" };
  }
  if (provider === "formsubmit") {
    const res = await fetch("https://formsubmit.co/ajax/" + recipient, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", Accept: "application/json",
        Referer: "https://kshitijdorageportfolio.vercel.app/",
        Origin: "https://kshitijdorageportfolio.vercel.app",
      },
      body: JSON.stringify({
        name: input.name, email: input.email, subject: input.subject, message: input.message,
        _replyto: input.email, _subject: "[Portfolio] " + input.subject, _template: "table",
        _url: "https://kshitijdorageportfolio.vercel.app/",
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const result = await res.json().catch(() => null) as { success?: boolean | string; message?: string } | null;
    if (res.ok && result?.success !== true && result?.success !== "true" && /activation/i.test(result?.message ?? "")) {
      return { ok: false, status: 503, error: "This contact form is awaiting email verification. Please email kshitijdorage26@gmail.com directly." };
    }
    if (!res.ok || (result?.success !== true && result?.success !== "true")) {
      console.error("[contact] form delivery rejected", res.status);
      return { ok: false, status: 502, error: deliveryError };
    }
    return { ok: true, provider: "formsubmit" };
  }
  if (provider === "resend") {
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !from) return { ok: false, status: 503, error: deliveryError };
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [recipient], reply_to: input.email, subject: "[Portfolio] " + input.subject,
        text: "Name: " + input.name + "\nEmail: " + input.email + "\nSubject: " + input.subject + "\n\n" + input.message,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] resend rejected", res.status);
      return { ok: false, status: 502, error: deliveryError };
    }
    return { ok: true, provider: "resend" };
  }
  return { ok: false, status: 503, error: deliveryError };
}
