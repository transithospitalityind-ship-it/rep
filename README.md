# TRANSIT Constellation — Monorepo

Five independent Next.js 16 / React 19 applications, one per production domain,
plus the shared brand package and the standalone enquiry service.

| App | Path | Domain | Routes |
|---|---|---|---|
| `apps/constellation` | central gateway | transithospitality.com | `/`, `/house`, `/engineering` |
| `apps/eu` | Europe | transithospitality.eu | `/`, `/partnerships` |
| `apps/asia` | Asia-Pacific | transithospitality.asia | `/`, `/partnerships` |
| `apps/in` | India | transithospitality.in | `/`, `/regions`, `/enquiries` |
| `apps/co-in` | India identity gateway | transithospitality.co.in | `/` |

The central directory links the four regional houses to their production
domains (external links). Each regional app serves its own domain at `/` — no
route prefixes, no host-based rewrites. See `docs/MIGRATION.md` for the
complete source-to-destination migration map and the design-preservation rules.

## Develop

```bash
npm install
npm run dev:in              # one app, with hot reload
npm run dev:enquiry-api     # the standalone enquiry service (localhost:8787)
```

## Build independently

Every app builds on its own:

```bash
npm run build:constellation
npm run build:eu
npm run build:asia
npm run build:in
npm run build:co-in
```

Each build emits `.next/standalone` (self-contained server bundle) plus the
regular `next start` output.

## Enquiry forms

The eu / asia / in forms post to `${NEXT_PUBLIC_ENQUIRY_API_URL}/api/enquiry`
when that variable is set (the standalone service under `services/enquiry-api`),
and to the app's own secured same-origin `/api/enquiry` route otherwise —
identical validation, consent, honeypot, rate limiting, reference numbers and
JSONL persistence either way. Set the variable per app in `.env.local` (see
each app's `.env.example`).

## Design freeze

The visual designs of all five houses are frozen. Architectural separation,
import fixes, route corrections and deployment configuration are permitted;
palette, type, spacing, copy and markup changes require explicit approval.
