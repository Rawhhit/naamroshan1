// One place for everything that changes when the business details are final.
export const site = {
  name: "NaamRoshan",
  tagline: "Get named by AI.",
  description:
    "NaamRoshan checks what ChatGPT, Gemini, Perplexity and Google's AI say when customers in your city ask for a business like yours, then fixes what keeps you out. Reports on WhatsApp, prices in rupees.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://naamroshan.example").replace(/\/$/, ""),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  firstVertical: "interior designers",
  engines: ["ChatGPT", "Gemini", "Perplexity", "Google AI"],
};

export const waLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/promise", label: "Our promise" },
];
