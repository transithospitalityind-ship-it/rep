# TRANSIT Constellation — Deployment Guide

Five independent Next.js applications, one per production domain. Each app
builds, runs and deploys on its own. Nothing here executes a deployment or
changes DNS — those steps are pending owner approval.

## App → domain mapping

| App                     | Package                  | Production domain          | Routes                                  |
| ----------------------- | ------------------------ | -------------------------- | --------------------------------------- |
| `apps/constellation`    | `@transit/constellation` | transithospitality.com     | `/`, `/house`, `/engineering`           |
| `apps/eu`               | `@transit/eu`            | transithospitality.eu      | `/`, `/partnerships`                    |
| `apps/asia`             | `@transit/asia`          | transithospitality.asia    | `/`, `/partnerships`                    |
| `apps/in`               | `@transit/in`            | transithospitality.in      | `/`, `/regions`, `/enquiries`           |
| `apps/co-in`            | `@transit/co-in`         | transithospitality.co.in   | `/`                                     |

The central directory (`apps/constellation`) links the four regional cards to
the four regional production domains as external links. Each regional app
serves its own domain directly at `/` — no route prefixes, no cross-app
rewrites, no host-based proxy.

## Option A — Vercel (per-app projects)

1. Import this repository once.
2. Create one Vercel project per app with **Root Directory** set to
   `apps/<name>` (each app contains a `vercel.json` declaring the Next.js
   framework preset).
3. Attach the production domain from the table above to its project; Vercel
   provisions SSL automatically once DNS is approved and pointed.
4. Set the environment variables below per project.

## Option B — Self-hosted Node (current preview style)

```bash
npm ci                     # workspace install at repo root
npm run build -w @transit/eu        # build one app
PORT=3000 npm run start -w @transit/eu   # serve it
```

Every app also emits a self-contained bundle at
`apps/<name>/.next/standalone` (see `next.config.mjs`, `output: 'standalone'`):
copy `server.js` + `.next/static` + `public` assets and run
`node server.js` with `PORT` set.

## Environment variables

| Variable                        | Scope            | Required | Purpose                                                                 |
| ------------------------------- | ---------------- | -------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_ENQUIRY_API_URL`   | eu / asia / in   | no       | Point the three partnership/enquiry forms at a separately deployed enquiry service. When unset, forms POST to the same-origin `/api/enquiry` route bundled in that app. |
| `PORT`                          | self-hosted      | no       | Listen port for `next start` / `server.js`.                              |

No other environment variables are read by application code. No secrets are
committed; server-side secrets belong only in the deployment platform's env
store.

## Enquiry API notes (eu / asia / in)

Each of the three apps bundles its own `src/app/api/enquiry/route.ts` —
server-side validation, consent gate, honeypot + timing + rate-limit
protection, and `TRC-…` reference numbers, byte-identical to the original
monolith endpoint. Accepted submissions append one JSON line per enquiry to
`<app cwd>/data/enquiries.jsonl`.

Deployment requirements:

- **Durable storage:** the JSONL file is instance-local. Before production
  traffic, attach durable persistence (managed database, CRM webhook, or the
  separately deployed enquiry service referenced by
  `NEXT_PUBLIC_ENQUIRY_API_URL`). Do not rely on the local file on ephemeral
  hosting.
- **Rate limiting** is in-memory per instance (6 enquiries / 30 min / IP).
  A multi-instance deployment should move this to the central enquiry service
  or a shared store.
- The endpoint sets no CORS headers — same-origin by default. A central
  enquiry service must add explicit origin allow-listing for the four regional
  domains.

## Pending approvals (not executed)

- DNS cutover for transithospitality.eu / .asia / .in / .co.in to the new
  regional deployments, and SSL issuance.
- Any change to the live preview deployment.
