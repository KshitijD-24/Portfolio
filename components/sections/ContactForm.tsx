"use client";

import { buttonClass } from "@/components/ui/Button";

import { useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { contactLimits, validateContact, type ContactErrors, type ContactInput } from "@/lib/validation";
import { cn } from "@/lib/cn";

type Status = { type: "idle" } | { type: "sending" } | { type: "success" } | { type: "error"; message: string };

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const update = (field: keyof ContactInput, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next).errors);
  };

  const blur = (field: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values).errors);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const result = validateContact(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(result.errors);
    if (!result.ok) {
      const first = Object.keys(result.errors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ type: "sending" });
    try {
      const honeypot = (form.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, company: honeypot }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors; delivery?: { url: string; fields: Record<string, string> } };
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      if (json.delivery) {
        const delivery = await fetch(json.delivery.url, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          referrerPolicy: "origin",
          body: JSON.stringify(json.delivery.fields),
          signal: AbortSignal.timeout(20_000),
        });
        const receipt = await delivery.json().catch(() => null) as { success?: boolean | string; message?: string } | null;
        if (!delivery.ok || (receipt?.success !== true && receipt?.success !== "true")) {
          throw new Error(/activation/i.test(receipt?.message ?? "") ? "This contact form is awaiting email verification. Please email kshitijdorage26@gmail.com directly." : "Your message could not be delivered. Please try again or use the email link below.");
        }
      } else if (json.ok !== true) {
        throw new Error("Your message could not be delivered. Please try again.");
      }
      setStatus({ type: "success" });
      setValues(empty);
      setTouched({});
    } catch (err) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  const field = (name: keyof ContactInput, label: string, props: { type?: string; autoComplete?: string; maxLength: number }) => (
    <div>
      <label htmlFor={`contact-${name}`} className="sf-label">
        {label}
      </label>
      <input
        id={`contact-${name}`}
        name={name}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete}
        maxLength={props.maxLength}
        required
        value={values[name]}
        onChange={(e) => update(name, e.target.value)}
        onBlur={() => blur(name)}
        aria-invalid={!!(touched[name] && errors[name])}
        aria-describedby={touched[name] && errors[name] ? `contact-${name}-error` : undefined}
        className={cn(
          "sf-field",
        )}
      />
      {touched[name] && errors[name] && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-red-300">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="hud hud-solid p-6 sm:p-8" aria-describedby="contact-status">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", { autoComplete: "name", maxLength: contactLimits.name.max })}
        {field("email", "Email", { type: "email", autoComplete: "email", maxLength: contactLimits.email.max })}
      </div>
      <div className="mt-5">{field("subject", "Subject", { maxLength: contactLimits.subject.max })}</div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="sf-label">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={contactLimits.message.max}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          aria-invalid={!!(touched.message && errors.message)}
          aria-describedby={touched.message && errors.message ? "contact-message-error" : "contact-message-count"}
          className={cn(
            "sf-field resize-y",
          )}
        />
        <div className="mt-1.5 flex justify-between text-sm">
          <span id="contact-message-error" className="text-red-300">{touched.message && errors.message}</span>
          <span id="contact-message-count" className="text-mist/60 tabular-nums">
            {values.message.length}/{contactLimits.message.max}
          </span>
        </div>
      </div>

      {/* honeypot — hidden from people, tempting for bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.type === "sending"}
          className={buttonClass("primary")}
        >
          {status.type === "sending" ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {status.type === "sending" ? "Transmitting…" : "Send transmission"}
        </button>
        <div id="contact-status" role="status" aria-live="polite" className="text-sm">
          {status.type === "success" && (
            <p className="flex items-center gap-2 text-emerald-300">
              <CircleCheck className="size-4" aria-hidden /> Message submitted — I'll get back to you soon.
            </p>
          )}
          {status.type === "error" && (
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-red-300">
                <CircleAlert className="size-4 shrink-0" aria-hidden /> {status.message}
              </p>
              <a className="inline-block text-orange underline underline-offset-4" href={"mailto:kshitijdorage26@gmail.com?subject=" + encodeURIComponent(values.subject || "Portfolio enquiry") + "&body=" + encodeURIComponent("Name: " + values.name + "\nEmail: " + values.email + "\n\n" + values.message)}>Send by email instead</a>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
