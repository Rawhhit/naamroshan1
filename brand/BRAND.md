# NaamRoshan brand kit v1 (December 2026)

Open `brand/index.html` in a browser for the full visual kit. This file is the short written version for agents and partners.

## Idea
"Naam roshan karna": to make one's name shine. When someone asks an AI who to trust, the client's name comes up, lit.
Symbol: a **diya** — a small, steady light. Visuals move from dark (invisible) to light (named).

Principles: show, don't tell (real AI answers as proof) · honest ranges, never fake exact ranks · warm, not loud · built for India (rupees, WhatsApp, Hinglish where natural, cheap phones).

## Mood: night + day
- **Night** sections: hero, 3D story, social covers, big numbers. `#0E0D0A` background, cream text, marigold glow.
- **Day** sections: anything people read (reports, pricing, onboarding). Paper `#FAF8F4`, ink text, teal for trust.
- Colour balance: 60% background, 30% text/panels, 8% teal, 2% marigold. One glowing thing per screen — usually the client's name.

## Logo
Files in `brand/logo/` (wordmark outlined, no fonts needed):
- `logo-horizontal-{light,dark,mono-ink,mono-white}.svg`, `logo-stacked-{light,dark}.svg`
- `mark.svg`, `mark-on-night.svg`, `mark-on-teal.svg` (WhatsApp/Instagram picture), `mark-mono-{ink,white}.svg`, `favicon.svg`
Wordmark: **Naam** Instrument Sans Semibold + ***Roshan*** Fraunces Italic.
Clear space = flame height. Minimum: horizontal 120px / 30mm; mark 24px; below that use the favicon.
Never stretch, recolour outside the palette, add effects, rotate, or place on busy backgrounds.

## Colour tokens
See `brand/tokens.css`. Key values: teal `#0F5D52`, marigold `#E59A1A`, glow `#F0B24A`, copper `#C8743A` (particles only), teal glow `#5CC2AE` (links on night), paper `#FAF8F4`, ink `#1C1B17`, night `#0E0D0A`, cream `#F3F0E8`.
Marigold is never body text on light backgrounds.

## Type
Headlines: Instrument Sans 600 with **exactly one** accent word in Fraunces Italic (the verb or the promise): "Get *named* by AI."
Body: Instrument Sans 400/500. Hindi: Noto Sans Devanagari. Numbers: tabular.
Never a whole line in the serif; never two accent words.

## Signature component
**AI answer card**: engine + date, the exact question, the real answer with the business name highlighted in marigold, and a Mentioned / Not mentioned chip. Used on the site, in reports, on WhatsApp and in social posts.
Any made-up name, number or price carries a **Sample** or **Draft** label.

## Motion and 3D
One particle system: flame → question bubble → magnifier → rising line → the visitor's business name.
Tokens: fast 150ms, base 240ms, slow 600ms, morph 1400ms (ease in-out). Audit progress shows a real counter ("Asking AI… 3 of 15").
Rules: all text in HTML (canvas is decoration), fewer particles or a still image on low-end phones, reduced-motion shows the still diya.

## Social
Templates in `brand/social/`: `post.png` 1080², `carousel.png` 1080², `reel.png` 1080×1920, `li.png` 1200×627.
Night covers stop the scroll; paper slides explain. Every post shows a real AI answer or a real number (or is labelled Sample).
Imagery: the product itself and real client premises in daylight with permission. No stock photos. Line icons 1.75px; no emoji as icons.

## Voice
Like a trusted CA, not a growth hacker. Calm, specific, honest about uncertainty.
Use: named, mentioned, answer, proof, fix, range, free check.
Avoid: guaranteed, hack, dominate, 10x, revolutionary, leverage, "AI-powered" as a selling point.
