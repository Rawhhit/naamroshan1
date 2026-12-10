# NaamRoshan website

Next.js 15 (App Router), TypeScript, plain CSS from the brand kit. No database yet.

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Settings
Copy `.env.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SITE_URL`: the final domain (used in sitemap, robots, llms.txt, schema).
- `NEXT_PUBLIC_WHATSAPP`: WhatsApp number, digits only (e.g. 919800000000). Empty hides WhatsApp links.
- `NEXT_PUBLIC_CONTACT_EMAIL`: shown in the footer.
- `AUDIT_WEBHOOK_URL` (server only, optional): where free-check requests are forwarded. Without it, requests are only logged.

## Pages
`/` home · `/free-audit` free check form · `/how-it-works` · `/pricing` (draft prices) · `/promise` · `/for/interior-designers` · `/about` · `/privacy` (draft).
AI-readable: `/robots.txt` (AI crawlers allowed), `/sitemap.xml`, `/llms.txt`, JSON-LD (ProfessionalService, FAQPage).

## Not built yet
- Saving requests (Supabase) and the real audit engine (asks the AI engines).
- WhatsApp sending (needs a WhatsApp Business API provider).
- Analytics.
