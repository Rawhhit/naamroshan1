// Shared rules for the free audit request, used by the form and the API.
export const categories = [
  "Interior designer",
  "Architect",
  "Dentist or clinic",
  "Salon or spa",
  "Coaching or tuition",
  "Restaurant or cafe",
  "Real estate",
  "Online brand (D2C)",
  "Other",
] as const;

export type AuditRequest = {
  business: string;
  category: string;
  city: string;
  area: string;
  website: string;
  name: string;
  whatsapp: string;
  email: string;
  consent: boolean;
};

export type Errors = Partial<Record<keyof AuditRequest, string>>;

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);

export function normalise(input: Record<string, unknown>): AuditRequest {
  return {
    business: clean(input.business, 80),
    category: clean(input.category, 40),
    city: clean(input.city, 50),
    area: clean(input.area, 60),
    website: clean(input.website, 200),
    name: clean(input.name, 60),
    whatsapp: clean(input.whatsapp, 20).replace(/[\s-]/g, ""),
    email: clean(input.email, 120),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };
}

export function validate(r: AuditRequest): Errors {
  const e: Errors = {};
  if (r.business.length < 2) e.business = "Enter your business name, as customers know it.";
  if (!categories.includes(r.category as (typeof categories)[number])) e.category = "Choose what kind of business it is.";
  if (r.city.length < 2) e.city = "Enter the city you work in.";
  if (r.name.length < 2) e.name = "Enter your name so we know who to talk to.";
  const digits = r.whatsapp.replace(/^\+?91/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.whatsapp = "Enter a 10-digit Indian mobile number, e.g. 98765 43210.";
  if (r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) e.email = "Check the email address, or leave it empty.";
  if (r.website && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(r.website)) e.website = "Check the website address, or leave it empty.";
  if (!r.consent) e.consent = "We need your OK to send the report on WhatsApp.";
  return e;
}
