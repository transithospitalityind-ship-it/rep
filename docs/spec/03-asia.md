# 03 — transithospitality.asia · "The Pacific Grid"

Task ID: 6-c. Segment folder: `src/app/asia/`. Site folder: `src/sites/asia/`. CSS prefix: `.asia-`.

## Design system

- Palette: midnight `#0A0F1E`; panel `#111A2E`; panel-edge `#1C2942`; cyan `#22D3EE`; signal green `#34D399`; warning amber `#F5A524` (used sparingly for "under evaluation"); text `#DCE6F5`; recessed `#7C8AA5`.
- Typography: display **Space Grotesk** (400/500/700) as `--asia-display`; telemetry **JetBrains Mono** (400/600) as `--asia-mono`. Body text uses Space Grotesk 400.
- Feel: a dark command room — the house at night. Data-dense panels, hairline grids, glowing status LEDs, terminal honesty. Calm, never gamer.
- Signature: a **status strip** under the nav (mono, animated ticker is allowed as a client component but must be static text without JS) reading `GRID NOMINAL · NODES 06 · WATCH 24/7 · LEDGER OPEN`, and an SVG **radar sweep** on the Grid page (CSS rotation animation, disabled under prefers-reduced-motion).
- All glows subtle: box-shadow with low-alpha cyan, never more than 12px blur.

## Pages (5 routes)

### / — The Grid (home)

- `AsiaNav`: dark bar — Wordmark (Space Grotesk, tight letterspacing) + links: Grid (/), Systems (/systems), Command (/command), Connect (/connect). Active link: cyan underline. Status strip below the nav.
- Hero: house line **TRANSIT — House of Hospitality** small mono above; overline mono cyan "TRANSIT — APAC COMMAND". H1: "One grid. Every property. Never dark." Lede: "Technology-led hospitality, property and estate stewardship across Asia-Pacific — sensed, logged and watched as a single grid, with the Bengaluru operating headquarters at its core." Actions: "Connect a property" (solid cyan, dark text) → /connect; "Inspect the systems" (ghost cyan) → /systems.
- Grid panel (the visual centerpiece): an SVG "network" — dark panel with a faint lat/long grid, six glowing nodes placed by approximate real coordinates, each labelled with node code + city + status. Use exactly these nodes and real coordinates:
  - BLR — Bengaluru — 12.9716° N, 77.5946° E — status: OPERATING HQ
  - SIN — Singapore — 1.3521° N, 103.8198° E — status: UNDER EVALUATION
  - TYO — Tokyo — 35.6762° N, 139.6503° E — status: UNDER EVALUATION
  - BKK — Bangkok — 13.7563° N, 100.5018° E — status: UNDER EVALUATION
  - KUL — Kuala Lumpur — 3.1390° N, 101.6869° E — status: UNDER EVALUATION
  - HKG — Hong Kong SAR — 22.3193° N, 114.1694° E — status: UNDER EVALUATION
  - Draw as a simple equirectangular mapping inside the panel; connect BLR to the others with faint hairlines. OPERATING HQ node glows signal green; evaluation nodes glow amber. Include a small radar sweep overlay centered on BLR.
- Node note (mono, small): "Status is stated as the house states it — operating today through India; international corridors join only after the readiness review. Source: transithospitality.com."
- `AsiaFooter`: midnight background, top hairline; Wordmark + house line; the four pillars as **glowing signal bars** — each pillar a vertical bar with a soft cyan top-glow, roman numeral + name + line beside it (the neon register, restated in this house's physics); columns Grid/Systems/Command/Connect + Global House; mono line `transithospitality.asia — the APAC address of the house`; © 2026 TRANSIT Hospitality Services.

### /systems — Systems

- Masthead: "Systems" + mono subline "The monitored disciplines of the grid."
- Five system modules, each a bordered panel with a status LED (green pulse) and 2–3 sentences:
  - CCTV & edge analytics — "Cameras exist for the safety of people and property. Frames are processed at the edge where the deployment allows it, retained on a written schedule, and owned by a named operator."
  - Access control & visitor management — "Doors, gates and registers are one system: entries logged, visitors announced, custody signed across watch changes."
  - Patrol telemetry — "Rounds are walked on schedule and written as they happen; telemetry confirms the log, never replaces it."
  - Sensor mesh — "Water, smoke, perimeter and climate sensors report to the same pane as the cameras — one pane, one operator."
  - Incident bus — "Every event enters one queue: seen, owned, escalated on agreed timelines. Nothing is handled outside the bus."
- Honest note (mono): "System scopes are set per engagement in the written proposal. The grid pane describes the operating model, not a claimed certification."
- CTA → /connect.

### /command — Command

- Masthead: "Command" + mono subline "The watch that never sleeps."
- Lede: "The command floor watches so the property can rest. One accountable operator per shift; one escalation ladder behind every operator."
- Escalation ladder (four tiers as stacked panels with tier codes): T-1 First watch — "the operator at the pane — sees, logs, acts first"; T-2 Shift supervisor — "owns the shift — confirms, escalates, reports"; T-3 Operations partner — "owns the territory — client communication and authority"; T-4 Principal — "the house's leadership — accountable to the owner, always reachable". Frame honestly: model, not headcount claims.
- Reporting rhythm panel: "Watch logs close at every change of watch. Owners receive one consolidated report on the agreed cadence — the record is shared, not summarised away."
- CTA → /connect.

### /connect — Connect (the conversion object)

- Masthead: "Connect" + mono subline "Bring a property onto the grid."
- `AsiaConnectForm` ('use client'): fields — Name, Company, Territory (select: India / Southeast Asia / East Asia / Indian Ocean / Other), Properties (select: 1 / 2–5 / 6–20 / 20+), Requirement (textarea ≥ 20 chars). Mono-styled inputs, cyan focus rings, dark validation notes in signal-red `#F87171`. Success panel: "Request logged on the grid. A TRANSIT operations partner responds within one working day." + mono line `info@transithospitality.com · transithospitality.com`.
- Note: "Corridors under evaluation join the route only after the readiness review — your request helps the house sequence it."

## Metadata

Distinctive per page ("Systems · TRANSIT APAC Command" etc.).

## icon.svg

Rounded-square midnight background `#0A0F1E`, cyan ring with a glowing node dot and a hairline crosshair forming a subtle "T", legible at 16px.
