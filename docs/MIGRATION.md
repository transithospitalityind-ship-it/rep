# TRANSIT CONSTELLATION — Monorepo Migration Map

> Phase 1 deliverable · blueprint: Master Architectural Correction & Implementation Blueprint
> Source of truth: `transithospitalityind-ship-it/rep` @ `main` (`2b22f089`) — 80 files, verified byte-identical to local audit copy.
> Rule: architectural separation only. Zero design changes. Original recoverable on `main`.

## 1. Current architecture (audited)

Single Next.js 16 / React 19 deployable. 11 pages + 1 API route + assets.
Host-based `proxy.ts` (Next 16 middleware) rewrites regional domains onto internal prefixed routes.
Cross-site sharing: only `@/brand/brand` (15 importers) and the root `layout.tsx` (`root.css` global) + central `not-found.tsx` + central `sitemap.ts`/`robots.ts`.
Forms: 3 client components POST `/api/enquiry` (same-origin, shared server-validated route with honeypot + timestamp + rate limit + consent + per-source validation + JSONL persistence + `TRC-*` reference numbers).
Fonts: all `next/font/google` (build-time). No env vars read anywhere. No hreflang anywhere. No public/ assets (all visuals are CSS/SVG/canvas).

## 2. Target architecture

```
/
├── package.json                  npm workspaces root
├── apps/
│   ├── constellation/            transithospitality.com — /, /house, /engineering
│   ├── eu/                       transithospitality.eu — /, /partnerships
│   ├── asia/                     transithospitality.asia — /, /partnerships
│   ├── in/                       transithospitality.in — /, /regions, /enquiries
│   └── co-in/                    transithospitality.co.in — /
├── packages/brand/               @transit/brand (BRAND, PILLARS, SIX_OPERATING_PILLARS, Wordmark)
├── services/enquiry-api/         standalone deployable enquiry service (preferred architecture)
└── docs/spec/                    unchanged, byte-for-byte
```

Each app: own `package.json`, `next.config.mjs` (+`transpilePackages: ['@transit/brand']`), `tsconfig.json` (`@/*` → `src/*`), `next-env.d.ts`, `vercel.json`, `.env.example`, root `layout.tsx` (merged: original root html/body/root.css + original site layout fonts/site.css/metadata), `sitemap.ts`, `robots.ts`, `not-found.tsx` (copy of central), `icon.svg`, CSS imports in original cascade order (root.css → site.css).

## 3. File-by-file map

### apps/constellation (central gateway — no regional routes remain)

| Source | Destination | Change |
|---|---|---|
| src/app/layout.tsx | apps/constellation/src/app/layout.tsx | none |
| src/app/page.tsx | apps/constellation/src/app/page.tsx | ① `@/brand/brand` → `@transit/brand` ② HOUSES: 4 card hrefs `/eu`,`/in`,`/asia`,`/co-in` → `https://transithospitality.eu/`, `.in`, `.asia`, `.co.in` ③ those 4 cards render as `<a target="_blank" rel="noopener noreferrer">` (same classes/markup; matches existing LIVE-card external convention) |
| src/app/not-found.tsx | apps/constellation/src/app/not-found.tsx | none |
| src/app/sitemap.ts | apps/constellation/src/app/sitemap.ts | rewritten to .com-only entries (engineering 0.7, house 0.9) — the source comment already anticipated per-domain split |
| src/app/robots.ts | apps/constellation/src/app/robots.ts | sitemap URL → `https://transithospitality.com/sitemap.xml` (single-deployable artifact corrected); rules unchanged |
| src/app/icon.svg · index.css · root.css | same paths | none |
| src/app/house/{layout,page}.tsx | same paths | page: brand import only |
| src/app/engineering/{layout,page,icon.svg} | same paths | page: brand import; 4× `<Link href="/in/enquiries">` → `href="https://www.transithospitality.in/enquiries"` (internal route no longer exists in central app; anchor copy already names that domain) |
| src/sites/house/** (8 files) | apps/constellation/src/sites/house/** | none |
| src/sites/engineering/** (7 files) | apps/constellation/src/sites/engineering/** | none |
| src/proxy.ts | — not migrated — | host→prefix rewrites are superseded by one-app-per-domain deployment (superseded architecture, documented here) |
| src/app/api/enquiry/route.ts | — moved out of apps — | lives in `services/enquiry-api/` (preferred) + byte-identical copies inside eu/asia/in as the secured same-origin fallback (source === 'eu'/'asia'/'in' validation preserved; central app has zero form consumers so the route is not needed there) |

### apps/eu

| Source | Destination | Change |
|---|---|---|
| src/app/eu/layout.tsx | apps/eu/src/app/layout.tsx | merged root layout: html/body/root.css (central) + eu fonts/site.css/metadata + `<div class="eu-root …">` wrapper — rendered DOM identical |
| src/app/eu/page.tsx | apps/eu/src/app/page.tsx | brand import; `/eu/partnerships` ×2 → `/partnerships`; `/eu/partnerships#enquiry` → `/partnerships#enquiry` |
| src/app/eu/partnerships/page.tsx | apps/eu/src/app/partnerships/page.tsx | 2× `/eu/partnerships` → `/partnerships` |
| src/app/eu/icon.svg | apps/eu/src/app/icon.svg | none |
| src/sites/eu/components/Nav.tsx | same path in app | brand import; EU_LINKS: `/eu`→`/`, `/eu#capabilities`→`/#capabilities`, `/eu/partnerships`→`/partnerships`, `/eu/partnerships#enquiry`→`/partnerships#enquiry`; brand `<Link href="/eu">`→`href="/"` |
| src/sites/eu/components/Footer.tsx | same | brand import; FOOTER_LINKS `/eu`→`/`, `/eu/partnerships`→`/partnerships`, `/eu/partnerships#eu-privacy`→`/partnerships#eu-privacy` |
| src/sites/eu/components/{Frame,Marginalia}.tsx | same | none |
| src/sites/eu/components/EuPartnershipForm.tsx | same | fetch target: `${NEXT_PUBLIC_ENQUIRY_API_URL}/api/enquiry` (env base, trailing slashes trimmed; falls back to same-origin `/api/enquiry` bundled in this app) — request/response contract untouched |
| src/sites/eu/site.css | same | none |
| — new — | src/app/{not-found.tsx, sitemap.ts, robots.ts} | not-found = copy of central; sitemap = www.transithospitality.eu `/` (1) + `/partnerships` (0.9); robots = same rules, own host |

### apps/asia — same pattern: layout merge (Marcellus/Jost, asia-root), page 2× `/asia/partnerships`→`/partnerships` (one `#enquiry`), Nav SECTIONS `/asia`→`/` `/asia#capabilities`→`/#capabilities` `/asia/partnerships`→`/partnerships` `#enquiry` variant, brand Link `/asia`→`/`, Footer 3 Links, CtaBand 2 Links, Form fetch env, + not-found/sitemap/robots/configs. Components HorizonRule, DawnHorizon, IndiaFoundationMark unchanged; site.css unchanged.

### apps/in — layout merge (Newsreader/Mulish, in-root), page `/in/enquiries` ×2→`/enquiries`, `/in/enquiries#enquiry-form`→`/enquiries#enquiry-form`, `/in/regions`→`/regions`; regions page `/in/enquiries?city=${slug}`→`/enquiries?city=${slug}` + 2 static; Nav LINKS `/in`→`/` `/in/regions`→`/regions` `/in/enquiries`→`/enquiries` + brand Link; Footer PAGES 3×; Form fetch env; cities.ts unchanged; ShiftClock unchanged; + not-found/sitemap/robots/configs.

### apps/co-in — layout merge (IBM Plex ×3, gw-root-frame; page.tsx carries metadata), page brand import only (DESTINATIONS are already absolute external links + mailto), icon.svg, sites/coin/site.css unchanged; + not-found/sitemap/robots/configs.

### packages/brand — src/brand/brand.tsx → packages/brand/src/brand.tsx byte-identical + package.json (`@transit/brand`, main `./src/brand.tsx`). 15 import sites rewritten `@/brand/brand` → `@transit/brand`. No other cross-app dependency exists (audited).

### services/enquiry-api (preferred architecture, blueprint §enquiry)

Standalone Node service (zero-framework `node:http`, ESM): `POST /api/enquiry` with the exact contract of the current route.ts (field-by-field validation, identical messages, honeypot `hpt`, `submittedAt` plausibility, 6-per-30-min/IP rate limit, consent gate, `TRC-*` references, identical JSON response shapes). Durable storage driver via env (`file` JSONL default / `sqlite` via node:sqlite / `postgres` via optional `pg`), CORS origin allowlist (`ALLOWED_ORIGINS`), optional server-side bearer token, `GET /healthz`. Secrets server-side only. `.env.example` + README included.

## 4. Enquiry architecture decision

`NEXT_PUBLIC_ENQUIRY_API_URL` set → forms POST `${base}/api/enquiry` (independent service).
Unset → forms POST same-origin `/api/enquiry` — each regional app bundles the byte-identical validated route, so no form ever points at a nonexistent endpoint (blueprint: "do not leave the regional forms pointing to a nonexistent endpoint"). Both options satisfy the blueprint's "appropriately secured central API"; the standalone service is the preferred production target and is fully deployable today.

## 5. SEO invariants preserved

- metadataBase/canonical already production-absolute per domain — unchanged.
- No hreflang exists (blueprint forbids invalid en-EU/en-ASIA — nothing to remove).
- Per-app sitemap/robots publish only their own domain (central sitemap drops regional entries).
- No canonical from regional to central domain anywhere.

## 6. Deletions on migration branch (original recoverable on main)

`src/**` (69 files incl. proxy.ts, api/enquiry, all monolith routes), root `next.config.mjs`, `tsconfig.json`, `next-env.d.ts` (superseded per-app). Kept: `docs/spec/**` (5 files), `AGENTS.md`, `.gitignore` (updated for monorepo), root `package.json` (workspaces), new root `README.md`.
