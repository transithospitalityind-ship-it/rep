# TRANSIT Constellation — Monorepo

The TRANSIT constellation is a monorepo of five independent Next.js (App Router,
React 19, TypeScript) applications. One central gateway owns the global house and
its two divisions; four regional houses — Europe, India, Asia-Pacific and the
Indian corporate identity gateway — are separate, independently deployable apps
that each serve their own production domain. Shared brand substance lives in the
`@transit/brand` workspace package.

## Tree

```
monorepo/
├── apps/
│   ├── constellation/   Central gateway — /, /house, /engineering
│   ├── eu/              TRANSIT Europe — /, /partnerships, /api/enquiry
│   ├── asia/            TRANSIT Asia-Pacific — /, /partnerships, /api/enquiry
│   ├── in/              TRANSIT India — /, /regions, /enquiries, /api/enquiry
│   └── co-in/           Identity gateway — /
├── packages/
│   └── brand/           @transit/brand — the shared brand DNA module
├── docs/
│   └── spec/            The five master blueprint specification documents
├── package.json         npm workspaces root
└── README.md
```

## Apps

| App           | Package name           | Production domain        |
| ------------- | ---------------------- | ------------------------ |
| constellation | @transit/constellation | transithospitality.com   |
| eu            | @transit/eu            | transithospitality.eu    |
| asia          | @transit/asia          | transithospitality.asia  |
| in            | @transit/in            | transithospitality.in    |
| co-in         | @transit/co-in         | transithospitality.co.in |

## Commands

```bash
npm install                          # install all workspaces
npm run build -w @transit/eu         # build one app
npm run start -w @transit/eu         # serve one app's production build
npm run build                        # build every workspace
```

Each app also runs standalone in development with `npm run dev` from its own
directory.

## The brand package

`packages/brand` publishes `@transit/brand` — BRAND facts, the four pillars, the
six operating pillars and the Wordmark. Every app imports brand substance only
from this package (`import { BRAND } from '@transit/brand'`) and renders it in
its own visual physics. Substance never changes; presentation is owned per app.

## Enquiry API

The eu, asia and in apps each bundle their own `/api/enquiry` route (server-side
validation, honeypot, timing and rate-limit protection). Accepted submissions
append one JSON line per enquiry to `<app cwd>/data/enquiries.jsonl`. Durable
production storage attaches at deployment — the endpoint never invents a backend.

## Design freeze

The designs of all five apps are frozen. Any change to palette, typography,
spacing, copy or markup requires explicit approval before it is made.
