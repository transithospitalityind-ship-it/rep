# 04 — transithospitality.co.in · "The Registry"

Task ID: 6-d. Segment folder: `src/app/co-in/`. Site folder: `src/sites/coin/`. CSS prefix: `.reg-`.

## Design system

- Palette: paper white `#FBFBF8`; graphite ink `#1C2433`; filing red `#A63A2E`; seal gold `#8C7442`; rule line `#D9D6CC`; recessed text `#6B7280`; filing surface `#F3F1EA`.
- Typography: headings **IBM Plex Serif** (400/600) as `--reg-display`; text **IBM Plex Sans** (400/500/600) as `--reg-text`; document metadata **IBM Plex Mono** (400/500) as `--reg-mono`.
- Feel: a filed document. Ruled tables, clause numbers, a seal, document furniture (folio lines, "doc class" labels in mono). Formal, calm, precise — the site a diligence reader trusts.
- Signature: the **circular seal** (inline SVG: two concentric circles, "TRANSIT · REGISTRY · INDIA" set around the ring via textPath, a serif "T" at the center, seal gold stroke) on the masthead and footer, plus mono document furniture on every page: top folio line `DOC CLASS: CORPORATE REGISTRY · JURISDICTION: INDIA`, bottom folio line `FOLIO <n> — transithospitality.co.in`.

## Pages (4 routes)

### / — The Registry (home)

- `RegNav`: paper masthead — Wordmark (Plex Serif) left; mono doc-class line; links: Registry (/), Governance (/governance), Partners (/partners), Careers (/careers). Active link: filing-red underline.
- Hero ("the cover page"): house line **TRANSIT — House of Hospitality** small above; H1: "The incorporated house of TRANSIT in India." Lede: "This registry holds the corporate spine of TRANSIT's India operations — how the entity is governed, who it works with, and who it employs. It is written for the serious reader: the diligence partner, the candidate, the advisor." The circular seal sits at the right of the hero (inline SVG).
- "The index" — a ruled table of contents linking the three folios with mono folio numbers (F-01 Governance, F-02 Partners, F-03 Careers) and one-line scopes.
- Charter lines (three ruled rows, serif): "One headquarters — Bengaluru, Karnataka, operating since 2024."; "Twelve service disciplines under one accountable operating model."; "Partnerships entered only against written scopes and verified credentials."
- `RegFooter`: ruled, paper-toned with ink text and the seal; Wordmark + house line; the four pillars **entered into a ruled schedule** (roman numeral, name, line, "entered" column with a red tick-rule glyph); folio columns + Global House link; mono lines `transithospitality.co.in — the corporate registry of the house in India` and `© 2026 TRANSIT Hospitality Services`.

### /governance — Folio 01 · Governance

- Masthead: "Folio 01 — Governance" + mono subline "How the house is run."
- Clause-numbered disciplines (numbered like a document: G-1…G-5, each 2–3 sentences):
  - G-1 Board discipline — "The house is directed from Bengaluru. Mr Gopal Raj, Founder/Director, holds the house standard; the operating council under the Chief Operating Officer runs delivery. Responsibility is named in writing — nothing runs on memory."
  - G-2 Audit & review — "Engagements are reviewed against their written scope on an agreed cadence. Records of inspection, escalation and review are kept and shared with the client."
  - G-3 Compliance calendar — "Statutory obligations are tracked on a calendar owned by a named officer. Where licensed professionals must sign, the house coordinates and the professional signs."
  - G-4 Information custody — "Client records, staff records and surveillance records are held under named custody with defined access. Grievances reach the house through its published desk, info@transithospitality.com."
  - G-5 Boundaries — "The house states its boundaries plainly: advisory opinions are not audits; coordination is not legal advice; regulated steps are referred to authorised professionals."
- Closing ruled note: "This folio describes governance in principle. Formal registration identifiers are published here only as issued, never invented." CTA → /partners.

### /partners — Folio 02 · Partners

- Masthead: "Folio 02 — Partners" + mono subline "Empanelment, in five steps."
- The five steps as a ruled process table (mono step numbers, title, 2 sentences):
  - 01 Enquiry — "The desk receives the enquiry and records the requirement against the house's service disciplines."
  - 02 Documentation — "Credentials, licences, insurance and safety records are collected in full before any assessment."
  - 03 Capability audit — "The house verifies capability against the written scope — references, demonstrations, site conditions."
  - 04 Empanelment — "Approved partners are entered on the register with a named owner at the house."
  - 05 SLA & review — "Every engagement runs to a written SLA, reviewed on the agreed cadence."
- "Registered international partners" (real, from the global site): AROMA 24/7 — Dubai / India — Scent partner — "refined fragrance programmes for hospitality environments"; doTERRA — USA / India — Wellness partner — "a thoughtful approach to wellness and sensory experience". Framed as publicly stated on the global house.
- Closing CTA → /careers? No — CTA: "Begin with an enquiry: info@transithospitality.com" + button to /careers ("Join the house") only if natural; keep CTA to the desk (email line) and a link to /careers.

### /careers — Folio 03 · Careers

- Masthead: "Folio 03 — Careers" + mono subline "The disciplines the house recruits for."
- Five role disciplines, each a ruled entry (mono code C-1…C-5, title, 2-sentence profile — no fake openings, no locations, no salaries):
  - C-1 Surveillance officers — "The steady presence at the pane and on the round: calm observation, written logs, disciplined handover."
  - C-2 Command-centre operators — "The operators who watch many properties as one — telemetry, incident queues, clean escalation."
  - C-3 Guest experience — "The craft of being cared for: service delivered to a written specification, warmth without intrusion."
  - C-4 Estate technicals — "Housekeeping craft at estate standard: surfaces, materials and methods matched and recorded."
  - C-5 Training & standards — "The people who keep the standard moving: induction, SOP certification, refresher routines."
- Application note (ruled panel): "Applications reach the registry desk at info@transithospitality.com. The house replies to every serious application; deployment follows verification, references and the pipeline in Register 02 of the Indian Ledger." (Link the phrase "Register 02" to /in/manpower — cross-house link is allowed and deliberate.)
- Closing line: "The house hires for temperament and trains for craft."

## Metadata

Distinctive per page ("Governance · TRANSIT Registry India" etc.).

## icon.svg

Rounded-square paper background `#FBFBF8`, filing-red outer ring, graphite serif "T" with a seal-gold dot, like a stamp on a file. Legible at 16px.
