# TRANSIT Constellation — Deployment Guide

Five independent Next.js applications, one per production domain. Nothing in
this repository performs a deployment or a DNS change — those steps require
the owner's explicit approval.

| App | Package | Production domain | Routes |
|---|---|---|---|
| `apps/constellation` | @transit/constellation | transithospitality.com | `/`, `/house`, `/engineering` |
| `apps/eu` | @transit/eu | transithospitality.eu | `/`, `/partnerships` |
| `apps/asia` | @transit/asia | transithospitality.asia | `/`, `/partnerships` |
| `apps/in` | @transit/in | transithospitality.in | `/`, `/regions`, `/enquiries` |
| `apps/co-in` | @transit/co-in | transithospitality.co.in | `/` |

The central directory (constellation) links the four regional cards to the
four production domains as external links; each regional app serves its own
domain at `/`. No host-based proxy exists any more — one deployment per app.

Every app folder is a complete standalone Next.js project: its own
`package.json` (dependency versions pinned to the verified build set), its own
`tsconfig.json`, `next.config.mjs` and `vercel.json`. There is no npm
workspaces root, no master root project and no shared package — the brand
module is vendored into each app at `src/brand/brand.tsx`. Select any single
folder and deploy it alone; nothing outside the folder is needed.

## Option A — Vercel (per-app projects)

1. Import the repository once.
2. Create five projects, each with **Root Directory** `apps/<name>`; the
   `vercel.json` in every app pins the Next.js framework preset.
3. Attach the production domain from the table above to its project; SSL is
   provisioned by the platform once DNS is approved.
4. Environment variables per project (see each app's `.env.example`):
   `NEXT_PUBLIC_ENQUIRY_API_URL` (eu/asia/in) — absolute base of the enquiry
   service; unset falls back to the app's own bundled `/api/enquiry` route.

## Option B — Node server (standalone output)

Every app emits a self-contained bundle (`output: 'standalone'`). Work inside
the app's folder only:

```bash
cd apps/in
npm install
npm run build
node .next/standalone/server.js   # PORT + HOSTNAME env
```

Dependency versions are pinned exactly in each app's `package.json`
(next 16.5.3, react 19.3.1, react-dom 19.3.1 — the set every app was verified
against with a clean per-directory install and build). Run `npm install` once
per folder to generate that folder's `package-lock.json` if you want
bit-reproducible installs on your own CI.

## Option C — Enquiry service

```bash
cd services/enquiry-api
npm install
npm start          # node server.mjs — PORT env, GET /healthz
```

`services/enquiry-api` is a standalone Node service (zero-framework
`node:http`, ESM) implementing the exact enquiry contract; it also ships a
Dockerfile. Configure `ALLOWED_ORIGINS` (the four regional origins),
`ENQUIRY_STORE_DRIVER` (`file` | `sqlite` | `postgres`), and — for serverless
targets — a `DATABASE_URL` so submissions survive ephemeral filesystems. Set
`NEXT_PUBLIC_ENQUIRY_API_URL` on each regional app to point its forms at this
service. Secrets live only in the service's server-side environment.

## Pending approvals (not executed by this migration)

- DNS cutover for transithospitality.eu / .asia / .in / .co.in to the new
  regional deployments, and SSL issuance.
- Any change to the existing live preview deployment.
