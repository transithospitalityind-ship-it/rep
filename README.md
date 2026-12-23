# TRANSIT Hospitality — Site Sources

Five **fully standalone Next.js 16 / React 19 projects**, one per production
domain, plus the standalone enquiry API service. There is no root project, no
npm workspaces, no shared packages — each folder below is a complete,
self-contained project you can run and deploy **individually, one by one**.

| Project | Folder | Domain | Routes |
|---|---|---|---|
| Central gateway | `apps/constellation` | transithospitality.com | `/`, `/house`, `/engineering` |
| Europe | `apps/eu` | transithospitality.eu | `/`, `/partnerships` |
| Asia-Pacific | `apps/asia` | transithospitality.asia | `/`, `/partnerships` |
| India | `apps/in` | transithospitality.in | `/`, `/regions`, `/enquiries` |
| India identity gateway | `apps/co-in` | transithospitality.co.in | `/` |
| Enquiry API | `services/enquiry-api` | (backend service) | `POST /api/enquiry`, `GET /healthz` |

The central gateway links the four regional houses to their production domains
(external links only). Each regional app serves its own domain at `/` — no
route prefixes, no host-based rewrites. See `docs/MIGRATION.md` for the
migration map and `docs/DEPLOYMENT.md` for the deployment runbook.

## Run any project locally

Each project owns its own `package.json` and dependencies. Work inside the
project folder only:

```bash
cd apps/eu          # or apps/asia, apps/in, apps/co-in, apps/constellation
npm install
npm run dev         # hot-reload dev server
```

## Build any project

```bash
cd apps/eu
npm run build       # emits .next/standalone (self-contained server bundle)
npm run start
```

## Deploy projects one by one

Every folder is deployable on its own — nothing outside the folder is needed:

- **Vercel:** import this repository once, then create one project per folder
  and set each project's **Root Directory** to e.g. `apps/eu`. Deploy each
  project independently.
- **Any other host:** upload/copy the single project folder (e.g. `apps/asia`),
  run `npm install && npm run build` inside it, and serve `.next/standalone`
  with `node .next/standalone/server.js`.

Shared brand code (wordmark, brand constants) is vendored into each app at
`src/brand/brand.tsx` so no folder depends on anything outside itself.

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
