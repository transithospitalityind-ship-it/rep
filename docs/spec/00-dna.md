# 00 — Shared Brand DNA & Build Constitution (ALL SITES) — v2, aligned to the Master Blueprints

You are building one "house" of the TRANSIT constellation. Read this file fully before writing any code. Substance never changes; visual expression is yours per your site spec. **v2 supersedes v1 wherever they differ — v2 encodes the user's four Master Blueprints (.in / .asia / .eu / .co.in).**

## The brand

- Brand name: **TRANSIT**
- Descriptor: **Hospitality, Property & Estate Stewardship**
- House line: **TRANSIT — House of Hospitality** (rendered uppercase where a site's design calls for it)
- Ownership philosophy: "The owner provides the asset. TRANSIT provides the operating ecosystem. The guest experiences the result."
- The four pillars of the house (footer signature of the regional sites):
  - **I Hospitality** — The craft of being cared for
  - **II Property & Facility** — Everything running, nothing heard
  - **III Staffing & Protocol** — Presence with discretion
  - **IV Estate & Lifestyle** — The details that define an estate

## The six operating pillars (regional capability architecture)

The Master Blueprints fix six operating pillars for the regional sites. Import them — never retype:

```tsx
import { SIX_OPERATING_PILLARS } from '@/brand/brand';
```

Render the names **verbatim, in this order**: 01 Property & Facility Management · 02 People & Talent Management · 03 Hotel & Guest Operations · 04 Food & Beverage Management · 05 Commercial & Brand Management · 06 Technology & Intelligence.

Rules: the six pillars are PAGE CONTENT (Page 01 overview + capability sections); the four house pillars remain the FOOTER signature. Never merge the two sets. Capabilities are "deployed per property requirement and confirmed during the enquiry process" — never claim a pillar is live in a specific city or country.

## Shared module (import, never duplicate)

```tsx
import { BRAND, PILLARS, SIX_OPERATING_PILLARS, Wordmark } from '@/brand/brand';
```

`Wordmark` renders `.brandmark > .brandmark__name + .brandmark__descriptor`. You MUST style both classes in your site CSS. Use `PILLARS` for footer pillar data, `SIX_OPERATING_PILLARS` for capability content. Never hardcode either set.

## The honesty doctrine (critical — no exceptions)

The global site states: "TRANSIT has no local tax registration, entity or operating infrastructure outside India at present; every market is entered only after entity, employment-law, immigration, tax, insurance, data-protection and supplier review." Therefore:

1. NEVER invent addresses, local phone numbers, branch offices, registration numbers (CIN/GST), certifications (ISO etc.), client names, client properties, or statistics.
2. **.in**: the seven confirmed service cities are exactly Bengaluru, Mumbai, Delhi, Noida, Gurugram, Chennai, Hyderabad (Bengaluru is the operating headquarters, est. 2024). No other active city. A visitor from another city may request an assessment — never promise availability.
3. **.asia / .eu**: India is the confirmed operating foundation; nothing outside India is operating. Distinguish established services from future regional opportunities. No speculative expansion dates. No flags, no maps implying operations, no `en-ASIA` / `en-EU` hreflang (invalid codes).
4. **.eu**: never claim or imply GDPR compliance or regulatory approval. Present the privacy position honestly (notice, purpose limitation, consent, minimisation) as TRANSIT's operating practice — not as a certification.
5. Verified facts you may use: Bengaluru operating headquarters (est. 2024); the seven service cities; founder Mr Gopal Raj (Founder/Director); the twelve service disciplines in four groups; three staffing tiers (Standard, The House Standard, Bespoke); contact email info@transithospitality.com; the four house pillars; the six operating pillars.
6. The stated position of the global house (rule quote above) may be quoted verbatim, attributed as "as stated by the global house — transithospitality.com".

## Forms — server-validated via the shared endpoint (v2 change)

All regional enquiry forms POST to the shared endpoint **`/api/enquiry`** (already built — do not modify it). Contract:

```
POST /api/enquiry
Content-Type: application/json
{
  "source": "in" | "asia" | "eu",
  "submittedAt": <Date.now() at submit>,
  "hpt": "",                      // honeypot — must stay empty; hide with CSS, tab-focus hidden
  "consent": true,                // explicit consent checkbox, required
  ...source-specific fields       // exact fields per your site brief
}
200 → { "ok": true, "reference": "TRC-XXXXXX" }
400 → { "ok": false, "errors": { "<field>": "message" }, "formError": "..." }
429 → { "ok": false, "formError": "rate limited" }
```

Client side: HTML5 + JS validation first; disable submit while posting; on success show the reference code and the line "Your enquiry has been received. A TRANSIT desk responds personally." Reset the form. On 400 map field errors inline. Never log or echo the payload beyond the confirmation state. Spam protection lives server-side (honeypot + timing + rate limit) — the client only supplies `hpt` and `submittedAt` honestly.

## Cross-domain link policy (v2)

- Every regional footer carries exactly ONE external link: **TRANSIT Global House — transithospitality.com** (label per blueprint: "TRANSIT Global Headquarters — transithospitality.com").
- **.in** Page 01 additionally links the specialist services website (transithospitality.services) once, in a dedicated "house addresses" context — not in the footer.
- **.asia** may reference .in once as the confirmed India presence. **.eu** links only the global house.
- No reciprocal link farms, no "sister site" grids.

## SEO & metadata (v2)

- Each site layout sets `metadataBase` to its production domain (e.g. `https://www.transithospitality.in`) and every page exports `metadata` with a unique title/description plus `alternates: { canonical: '<production-url>' }`.
- Never emit invalid hreflang (`en-ASIA`, `en-EU`). Omit hreflang entirely unless a real language-country page exists.
- JSON-LD: one `Organization` node per home page (`name`, `url`, `parentOrganization: https://transithospitality.com`, `slogan`, `description`). **.in** may add `areaServed` with the seven confirmed cities. NO `LocalBusiness`, NO `address`, NO telephone — these are not verified for the regional sites.
- Semantic page structure, one `<h1>` per page, labelled sections, skip link.

## Hard build rules

1. Next.js 16 App Router + React 19 + TypeScript strict. Plain CSS only (one `site.css` per site). NO Tailwind, no CSS-in-JS, no framer-motion, no external UI libs.
2. Fonts via `next/font/google` in the site's `layout.tsx`, exposed as CSS variables and used by the site CSS. Exactly the fonts your spec assigns — no others.
3. `'use client'` ONLY where a component is interactive (forms, clocks, animated sections). Everything else is a server component.
4. All graphics are inline SVG or CSS. No `<img>`, no external images, no photos.
5. No emojis anywhere. No lorem ipsum. No placeholder comments. All copy comes from your site brief — you may expand a sentence where the brief invites it, never contradict it.
6. Accessibility: semantic landmarks (header/nav/main/footer), labelled sections (`aria-labelledby`), visible `:focus-visible` styles, contrast AA on all text, every animation guarded by `@media (prefers-reduced-motion: reduce)`.
7. Responsive: fluid type via clamp(); layouts collapse gracefully at ~720px; footer pillars wrap to 2×2 on narrow screens.
8. Each site owns: `src/app/<segment>/` (layout + pages + icon.svg) and `src/sites/<site>/` (site.css + components). Import ONLY `@/brand/brand` and files under your own two directories. Never import another house's files.
9. Per-page metadata: export `metadata` from each page file — unique title + description + canonical for that jurisdiction.
10. Footer invariants (every page of .in / .asia / .eu): the wordmark + descriptor; the house line; the four house pillars rendered in your site's native physics; the site's own domain; the single Global House link; © 2026 TRANSIT Hospitality Services. **The .co.in gateway is exempt** — its footer is one minimal line by design (blueprint: lightweight identity gateway, no duplication).
11. Every page shares the site's header/nav and footer components from `src/sites/<site>/components/`.
12. The house line "TRANSIT — House of Hospitality" must appear visibly on the home page (hero area), and verbatim as "TRANSIT — THE HOUSE OF HOSPITALITY" on the .co.in gateway.

## Component conventions

- Server component files export named or default React components; no state.
- Client components: the form component(s) only, plus any animated clock/ticker your brief names. Use `useState`; no other hooks unless necessary; clean up listeners in `useEffect` returns.
- CSS class prefix per site: `.eu-`, `.in-`, `.asia-` (gateway uses `.gw-`). No class name collisions across sites.

## File contract

```
src/app/<segment>/layout.tsx        fonts + metadataBase + theme wrapper <div class="<prefix>root">
src/app/<segment>/page.tsx          Page 01
src/app/<segment>/<inner>/page.tsx  further pages per your brief
src/app/<segment>/icon.svg          favicon
src/sites/<site>/site.css           the whole design system
src/sites/<site>/components/…       Nav, Footer, form component(s), spec-named pieces
```
