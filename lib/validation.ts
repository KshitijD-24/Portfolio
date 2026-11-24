/** Shared by the client form and the server route so rules never drift apart. */
export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 140 },
  message: { min: 20, max: 4000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(raw: Partial<Record<keyof ContactInput, unknown>>): {
  ok: boolean;
  data: ContactInput;
  errors: ContactErrors;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data: ContactInput = {
    name: str(raw.name),
    email: str(raw.email).toLowerCase(),
    subject: str(raw.subject),
    message: str(raw.message),
  };
  const errors: ContactErrors = {};

  if (data.name.length < contactLimits.name.min) errors.name = "Please enter your name.";
  else if (data.name.length > contactLimits.name.max) errors.name = `Name must be under ${contactLimits.name.max} characters.`;

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > contactLimits.email.max || !EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";

  if (data.subject.length < contactLimits.subject.min) errors.subject = "Please add a short subject.";
  else if (data.subject.length > contactLimits.subject.max) errors.subject = `Subject must be under ${contactLimits.subject.max} characters.`;

  if (data.message.length < contactLimits.message.min) errors.message = `Please write at least ${contactLimits.message.min} characters.`;
  else if (data.message.length > contactLimits.message.max) errors.message = `Message must be under ${contactLimits.message.max} characters.`;

  return { ok: Object.keys(errors).length === 0, data, errors };
}
