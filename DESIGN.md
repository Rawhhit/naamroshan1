# DESIGN.md — NaamRoshan AI visibility prototype

Brand: **NaamRoshan** ("naam roshan karna": to make one's name shine). Tagline: "Get named by AI." Logo: marigold sun mark + Fraunces wordmark.

Feeling: **calm, honest, clear**. A trusted advisor showing you evidence, not a growth-hack tool.
Audience: Indian small-business owners (interior designers, clinics, D2C), not technical, often on a phone.

> Direction chosen without the UXKIN reference library (it did not connect this session),
> so it is based on the brief and the rules below, not on compared real sites.

## Color
Light theme by default; dark theme via `prefers-color-scheme` and a toggle.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#FAF8F4` | `#14130F` | Page background (warm paper, not stark white) |
| `--surface` | `#FFFFFF` | `#1D1C17` | Cards, inputs, panels |
| `--surface-2` | `#F2EEE6` | `#262520` | Quiet bands, AI answer blocks |
| `--border` | `#E3DDD1` | `#38362E` | Dividers, card borders |
| `--text` | `#1C1B17` | `#F3F0E8` | Body and headings |
| `--text-muted` | `#5E5A50` | `#B3AE9F` | Secondary text (≥4.5:1 on bg) |
| `--primary` | `#0F5D52` | `#5CC2AE` | Buttons, links, focus — deep teal = trust |
| `--primary-ink` | `#FFFFFF` | `#0B1F1B` | Text on primary |
| `--primary-soft` | `#E1F0EC` | `#173530` | Selected states, "you are here" |
| `--accent` | `#E59A1A` | `#F0B24A` | Marigold highlight: the business's own name in AI answers, step markers. Never for body text on light bg |
| `--success` | `#1F7A3E` | `#5BCB83` | "Mentioned", improvements |
| `--warning` | `#9A5B00` | `#E8A93B` | "Partly", caveats |
| `--error` | `#B42318` | `#F07A6E` | "Not mentioned", problems |

Rule: one primary, one accent. No gradients on text, no purple.

## Typography
- Display: **Fraunces** (serif, 600) — headings only. Editorial and human; signals "we explain".
- Body/UI: **Instrument Sans** (400/500/600). Hindi: **Noto Sans Devanagari** fallback.
- Scale (px / line-height): 14/20 · 16/26 (body) · 18/28 · 22/30 · 28/36 · 36/44 · 48/56 · 60/66 (hero, desktop only).
- Body max width 66ch. Numbers use `font-variant-numeric: tabular-nums` in reports.

## Spacing
4-based scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Section padding 96 desktop / 64 mobile.
Content width 1120px; reading width 680px.

## Shape and depth
Radius: 6 (inputs, chips) · 12 (cards) · 999 (pills). One shadow: `0 1px 2px rgb(0 0 0 / .05), 0 8px 24px rgb(0 0 0 / .06)`; dark mode uses borders instead of shadow.

## Components
- **Button**: primary (filled teal), secondary (outlined), quiet (text). 44px min height. Hover darkens 8%; focus = 3px `--primary` outline offset 2px; disabled 50% opacity.
- **Input**: 48px, 1px border, label always visible above (no placeholder-only labels).
- **AI answer card** (signature): engine label + the exact question asked, then the answer text with the business name highlighted in marigold if present, and a status chip (Mentioned / Not mentioned). This is the "show, don't tell" device used everywhere.
- **Stepper / "You are here"**: horizontal on desktop, vertical on phone; current step in `--primary-soft`.
- **Term tooltip**: dotted underline on jargon (AEO, schema…) → plain-language explanation on hover/focus/tap.
- **Card**: surface + border + 12 radius; varied layouts, never three identical cards in a row.
- **Nav**: logo left, 3 links, one primary button. Footer: promise link, pricing, contact (WhatsApp).

## Imagery and icons
- Icons: inline SVG, 1.75px stroke, Lucide-style line icons. No emoji as icons.
- No stock photos. Visuals are the product itself: real-looking AI answer cards, report fragments, roadmap.
- All sample data in the prototype is clearly labelled **Sample**.
