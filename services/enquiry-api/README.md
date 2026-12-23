# @transit/enquiry-api

Standalone, deployable form backend for the TRANSIT regional sites. Implements
the exact contract of the constellation `/api/enquiry` route it was extracted
from: server-side field validation with identical copy, honeypot (`hpt`),
timestamp plausibility, 6-per-30-minutes-per-IP rate limiting, consent gate,
`TRC-*` reference numbers and identical response shapes.

## Run

```bash
npm install          # workspace root, or inside services/enquiry-api
npm run start        # PORT defaults to 8787
curl localhost:8787/healthz
```

## Production notes

- **Storage**: `file` driver writes `data/enquiries.jsonl` — durable on any
  host with a persistent volume. `sqlite` uses `node:sqlite`. For serverless
  platforms use the `postgres` driver + `DATABASE_URL` (do not rely on
  ephemeral local files). Persist failures are logged loudly, never silently.
- **CORS/origin**: `ALLOWED_ORIGINS` must list the regional origins that may
  post forms; anything else gets 403. No wildcard origins.
- **Rate limiting** is per-instance in-memory (identical to the original
  route). Move the window into the shared store if you run many replicas.
- **Secrets**: `ENQUIRY_API_TOKEN`, `DATABASE_URL` etc. live only in the
  server environment. Client apps never receive secrets — they configure the
  endpoint URL only (`NEXT_PUBLIC_ENQUIRY_API_URL`).

## Deployment

`Dockerfile` included (node:22-alpine). Any Node 22.5+ runtime works:
`node server.mjs` behind your TLS terminator.
