import type { CSSProperties } from 'react';
import Link from 'next/link';
import { BRAND, PILLARS, Wordmark } from '../../brand/brand';
import Reveal from '@/sites/engineering/components/Reveal';
import { drawDelay } from '@/sites/engineering/components/draw';
import KineticRow from '@/sites/engineering/components/KineticRow';
import LiveStrip from '@/sites/engineering/components/LiveStrip';
import OpsPanel from '@/sites/engineering/components/OpsPanel';
import ScrollFillTitle from '@/sites/engineering/components/ScrollFillTitle';

/**
 * THE INVISIBLE ENGINE — the TRANSIT infrastructure engineering division.
 *
 * Content doctrine (per docs/spec/00-dna.md): capability statements only —
 * no deployments, offices, certifications, clients or statistics are
 * invented. The only live figures on the page are the reader's own clock,
 * session, viewport and the concept visualisation, which labels itself.
 */

const NAV = [
  { href: '#model', label: 'Model' },
  { href: '#services', label: 'Services' },
  { href: '#operations', label: 'Operations' },
  { href: '#discipline', label: 'Discipline' },
  { href: '#engage', label: 'Engage' },
];

const KINETIC_A = ['Network Reliability', 'Systems Design', 'Observability', 'Edge Operations'];
const KINETIC_B = ['Security by Design', 'Redundancy', 'Precision', 'Restraint'];
const KINETIC_C = ['One Ecosystem', 'The Guest Experiences the Result'];

/* ------------------------------------------------------------------ */
/* FIG. 01 — the operating model: owner → ecosystem → guest            */
/* ------------------------------------------------------------------ */

function EcosystemDiagram() {
  return (
    <svg
      className="eng-diagram"
      viewBox="0 0 1040 400"
      role="img"
      aria-label="The ownership philosophy drawn as one continuous chain: the owner provides the asset, TRANSIT provides the operating ecosystem, the guest experiences the result."
    >
      <text className="eng-diagram__fig eng-draw__fade" x="24" y="34">
        FIG. 01 — THE OPERATING MODEL
      </text>
      <text className="eng-diagram__fig eng-draw__fade" x="1016" y="34" textAnchor="end">
        ONE ECOSYSTEM · ONE STANDARD
      </text>

      {/* Owner */}
      <circle className="eng-diagram__node" pathLength={1} cx="210" cy="196" r="78" style={drawDelay(0)} />
      <circle className="eng-diagram__line" pathLength={1} cx="210" cy="196" r="60" style={drawDelay(1)} />
      <text className="eng-diagram__label eng-draw__fade" x="210" y="298" textAnchor="middle" style={drawDelay(5)}>
        THE OWNER
      </text>
      <text className="eng-diagram__sub eng-draw__fade" x="210" y="320" textAnchor="middle" style={drawDelay(6)}>
        PROVIDES THE ASSET
      </text>

      {/* Flow A — asset into the ecosystem */}
      <line className="eng-diagram__flow eng-draw__fade" x1="296" y1="196" x2="416" y2="196" style={drawDelay(2)} />
      <circle className="eng-diagram__pulse eng-diagram__pulse--a" r="4.5" cx="0" cy="0">
        <animateMotion dur="3.4s" repeatCount="indefinite" path="M296 196 H416" />
      </circle>

      {/* TRANSIT — the ecosystem */}
      <circle className="eng-diagram__node" pathLength={1} cx="520" cy="196" r="96" style={drawDelay(3)} />
      <circle
        className="eng-diagram__ring eng-diagram__ring--gold"
        pathLength={1}
        cx="520"
        cy="196"
        r="74"
        style={drawDelay(4)}
      />
      <text
        className="eng-diagram__letter eng-draw__fade"
        x="520"
        y="196"
        textAnchor="middle"
        dominantBaseline="central"
        style={drawDelay(6)}
      >
        T
      </text>
      <text className="eng-diagram__label eng-draw__fade" x="520" y="322" textAnchor="middle" style={drawDelay(6)}>
        TRANSIT
      </text>
      <text className="eng-diagram__sub eng-draw__fade" x="520" y="344" textAnchor="middle" style={drawDelay(7)}>
        THE OPERATING ECOSYSTEM
      </text>

      {/* Flow B — the result reaching the guest */}
      <line className="eng-diagram__flow eng-draw__fade" x1="624" y1="196" x2="744" y2="196" style={drawDelay(3)} />
      <circle className="eng-diagram__pulse eng-diagram__pulse--b" r="4.5" cx="0" cy="0">
        <animateMotion
          dur="3.4s"
          repeatCount="indefinite"
          path="M624 196 H744"
          keyPoints="0;0;1"
          keyTimes="0;0.5;1"
          calcMode="linear"
        />
      </circle>

      {/* Guest */}
      <circle className="eng-diagram__node" pathLength={1} cx="830" cy="196" r="78" style={drawDelay(4)} />
      <circle className="eng-diagram__line" pathLength={1} cx="830" cy="196" r="60" style={drawDelay(5)} />
      <text className="eng-diagram__label eng-draw__fade" x="830" y="298" textAnchor="middle" style={drawDelay(7)}>
        THE GUEST
      </text>
      <text className="eng-diagram__sub eng-draw__fade" x="830" y="320" textAnchor="middle" style={drawDelay(8)}>
        EXPERIENCES THE RESULT
      </text>

      {/* The chain, measured */}
      <line className="eng-diagram__line" pathLength={1} x1="210" y1="368" x2="830" y2="368" style={drawDelay(8)} />
      <line className="eng-diagram__line" pathLength={1} x1="210" y1="362" x2="210" y2="374" style={drawDelay(8)} />
      <line className="eng-diagram__line" pathLength={1} x1="830" y1="362" x2="830" y2="374" style={drawDelay(8)} />
      <text className="eng-diagram__sub eng-draw__fade" x="520" y="390" textAnchor="middle" style={drawDelay(9)}>
        ONE CONTINUOUS CHAIN OF CUSTODY
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* The six engineered provisions — service figures                     */
/* ------------------------------------------------------------------ */

function IconNetwork() {
  return (
    <svg className="eng-plate__art" viewBox="0 0 120 120" role="img" aria-label="A property network drawn as connected nodes">
      <line pathLength={1} x1="60" y1="54" x2="22" y2="30" style={drawDelay(1)} />
      <line pathLength={1} x1="60" y1="54" x2="98" y2="30" style={drawDelay(2)} />
      <line pathLength={1} x1="60" y1="54" x2="30" y2="92" style={drawDelay(3)} />
      <line pathLength={1} x1="60" y1="54" x2="90" y2="92" style={drawDelay(4)} />
      <circle pathLength={1} cx="22" cy="30" r="7" style={drawDelay(2)} />
      <circle pathLength={1} cx="98" cy="30" r="7" style={drawDelay(3)} />
      <circle pathLength={1} cx="30" cy="92" r="7" style={drawDelay(4)} />
      <circle pathLength={1} cx="90" cy="92" r="7" style={drawDelay(5)} />
      <circle pathLength={1} cx="60" cy="54" r="11" style={drawDelay(0)} />
      <circle className="eng-plate__fillpart" cx="60" cy="54" r="4" />
      <path className="eng-plate__accentline" pathLength={1} d="M46 32 A16 16 0 0 1 74 32" style={drawDelay(6)} />
      <path className="eng-plate__accentline" pathLength={1} d="M52 24 A10 10 0 0 1 68 24" style={drawDelay(7)} />
    </svg>
  );
}

function IconPlatform() {
  return (
    <svg className="eng-plate__art" viewBox="0 0 120 120" role="img" aria-label="An operating platform drawn as three connected layers">
      <rect pathLength={1} x="26" y="20" width="68" height="20" rx="3" style={drawDelay(0)} />
      <rect pathLength={1} x="26" y="50" width="68" height="20" rx="3" style={drawDelay(1)} />
      <rect pathLength={1} x="26" y="80" width="68" height="20" rx="3" style={drawDelay(2)} />
      <rect className="eng-plate__fillpart" x="26" y="50" width="68" height="20" rx="3" />
      <line className="eng-plate__accentline" pathLength={1} x1="60" y1="40" x2="60" y2="50" style={drawDelay(3)} />
      <line className="eng-plate__accentline" pathLength={1} x1="60" y1="70" x2="60" y2="80" style={drawDelay(4)} />
      <line pathLength={1} x1="104" y1="30" x2="104" y2="90" style={drawDelay(5)} />
      <circle pathLength={1} cx="104" cy="30" r="3" style={drawDelay(6)} />
      <circle pathLength={1} cx="104" cy="60" r="3" style={drawDelay(7)} />
      <circle pathLength={1} cx="104" cy="90" r="3" style={drawDelay(8)} />
    </svg>
  );
}

function IconSecurity() {
  return (
    <svg className="eng-plate__art" viewBox="0 0 120 120" role="img" aria-label="A shield with a keyhole, security by design">
      <path
        pathLength={1}
        d="M60 16 L92 28 V62 C92 84 78 97 60 104 C42 97 28 84 28 62 V28 Z"
        style={drawDelay(0)}
      />
      <path
        className="eng-plate__fillpart"
        d="M60 26 L82 34 V60 C82 76 73 87 60 92 C47 87 38 76 38 60 V34 Z"
      />
      <circle className="eng-plate__accentline" pathLength={1} cx="60" cy="52" r="8" style={drawDelay(2)} />
      <line className="eng-plate__accentline" pathLength={1} x1="60" y1="60" x2="60" y2="76" style={drawDelay(3)} />
    </svg>
  );
}

function IconObservability() {
  return (
    <svg className="eng-plate__art" viewBox="0 0 120 120" role="img" aria-label="An observability scope with a heartbeat trace">
      <path pathLength={1} d="M20 34 V22 H32" style={drawDelay(0)} />
      <path pathLength={1} d="M88 22 H100 V34" style={drawDelay(1)} />
      <path pathLength={1} d="M100 86 V98 H88" style={drawDelay(2)} />
      <path pathLength={1} d="M32 98 H20 V86" style={drawDelay(3)} />
      <circle className="eng-plate__fillpart" cx="60" cy="58" r="22" />
      <polyline
        className="eng-plate__accentline"
        pathLength={1}
        points="28,60 46,60 54,42 64,80 72,60 92,60"
        style={drawDelay(4)}
      />
    </svg>
  );
}

function IconEdge() {
  return (
    <svg className="eng-plate__art" viewBox="0 0 120 120" role="img" aria-label="An edge camera above a rack unit">
      <rect pathLength={1} x="20" y="22" width="46" height="28" rx="3" style={drawDelay(0)} />
      <line pathLength={1} x1="66" y1="36" x2="68" y2="36" style={drawDelay(1)} />
      <circle pathLength={1} cx="78" cy="36" r="10" style={drawDelay(1)} />
      <circle className="eng-plate__fillpart" cx="78" cy="36" r="6" />
      <circle className="eng-plate__accentline" pathLength={1} cx="78" cy="36" r="4" style={drawDelay(2)} />
      <line pathLength={1} x1="43" y1="50" x2="43" y2="64" style={drawDelay(3)} />
      <rect pathLength={1} x="28" y="64" width="64" height="36" rx="3" style={drawDelay(4)} />
      <line pathLength={1} x1="28" y1="76" x2="92" y2="76" style={drawDelay(5)} />
      <line pathLength={1} x1="28" y1="88" x2="92" y2="88" style={drawDelay(6)} />
      <circle className="eng-plate__accentline" pathLength={1} cx="36" cy="70" r="2.5" style={drawDelay(7)} />
      <circle className="eng-plate__accentline" pathLength={1} cx="36" cy="82" r="2.5" style={drawDelay(8)} />
    </svg>
  );
}

function IconData() {
  return (
    <svg className="eng-plate__art" viewBox="0 0 120 120" role="img" aria-label="Rising bars flowing into a single intelligence node">
      <rect pathLength={1} x="26" y="66" width="16" height="32" style={drawDelay(0)} />
      <rect pathLength={1} x="50" y="48" width="16" height="50" style={drawDelay(1)} />
      <rect pathLength={1} x="74" y="30" width="16" height="68" style={drawDelay(2)} />
      <line pathLength={1} x1="20" y1="98" x2="96" y2="98" style={drawDelay(3)} />
      <polyline
        className="eng-plate__accentline"
        points="34,64 58,46 82,28"
        strokeDasharray="5 6"
        style={drawDelay(4)}
      />
      <circle className="eng-plate__accentline" pathLength={1} cx="98" cy="24" r="7" style={drawDelay(5)} />
      <circle className="eng-plate__fillpart" cx="98" cy="24" r="3" />
    </svg>
  );
}

const SERVICES: {
  fig: string;
  art: () => React.ReactElement;
  title: string;
  line: string;
  tag: string;
}[] = [
  {
    fig: 'FIG. 01 — PROPERTY NETWORK',
    art: IconNetwork,
    title: 'Network & Connectivity Engineering',
    line: 'Property networks, guest connectivity and the integration paths between booking, operations and building systems — designed as one topology, never a pile of boxes.',
    tag: 'Supports — Technology & Intelligence',
  },
  {
    fig: 'FIG. 02 — OPERATING PLATFORM',
    art: IconPlatform,
    title: 'Systems & Platform Engineering',
    line: 'The operating platform beneath hotel, guest and facility operations, engineered so every pillar of the house runs on shared foundations and speaks one language.',
    tag: 'Supports — All six operating pillars',
  },
  {
    fig: 'FIG. 03 — SECURITY BY DESIGN',
    art: IconSecurity,
    title: 'Security & Trust Engineering',
    line: 'Access, surveillance and data protection drawn in from the first sketch — security treated as a property of the architecture, not a sticker applied afterwards.',
    tag: 'Supports — The house standard',
  },
  {
    fig: 'FIG. 04 — OBSERVABILITY',
    art: IconObservability,
    title: 'Observability & Reliability Engineering',
    line: 'Monitoring, alerting and failover discipline, so a fault is found, understood and resolved before a guest could ever describe it.',
    tag: 'Supports — Hotel & Guest Operations',
  },
  {
    fig: 'FIG. 05 — EDGE SYSTEMS',
    art: IconEdge,
    title: 'Edge & On-Premise Systems',
    line: 'The property-level estate — controllers, cameras, door access and network closets — specified, hardened and documented to a single written standard.',
    tag: 'Supports — Property & Facility Management',
  },
  {
    fig: 'FIG. 06 — DATA & INTELLIGENCE',
    art: IconData,
    title: 'Data & Intelligence Engineering',
    line: 'Pipelines and reporting that turn daily operations into visible, decision-ready intelligence for owners and operators — substance, not dashboards for their own sake.',
    tag: 'Supports — Commercial & Brand Management',
  },
];

/* ------------------------------------------------------------------ */

const PRINCIPLES = [
  {
    n: '01',
    name: 'Precision over decoration',
    line: 'Every system is drawn before it is built, and nothing is added that the operation does not need.',
  },
  {
    n: '02',
    name: 'Redundancy over hope',
    line: 'Failover paths, sealed backups and boring reliability are engineered in — never wished for.',
  },
  {
    n: '03',
    name: 'Security by design',
    line: 'Protection is a property of the architecture from the first line, not a patch applied after.',
  },
  {
    n: '04',
    name: 'Restraint over noise',
    line: 'Quiet systems, quiet interfaces, quiet rooms. Engineering is heard only when it fails — and it does not fail.',
  },
  {
    n: '05',
    name: 'One ecosystem, one standard',
    line: 'Every component answers to the same house standard, so a property behaves as one system.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND.name,
  url: 'https://transithospitality.com',
  slogan: BRAND.houseLine,
  description:
    'TRANSIT Hospitality Services — hospitality, property and estate stewardship, with infrastructure engineered in-house as one operating ecosystem.',
};

export default function EngineeringPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------- Topbar ---------- */}
      <header className="eng-topbar">
        <div className="eng-shell eng-topbar__row">
          <Wordmark />
          <span className="eng-topbar__division">Infrastructure Engineering</span>
          <nav className="eng-topbar__nav" aria-label="Sections">
            {NAV.map((item) => (
              <a key={item.href} className="eng-topbar__link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <span className="eng-topbar__status">
            <span className="eng-status-dot" />
            One ecosystem — nominal
          </span>
        </div>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className="eng-hero" aria-labelledby="eng-hero-title">
          <div className="eng-hero__grid" aria-hidden="true" />
          <div className="eng-shell eng-hero__inner">
            <p className="eng-hero__eyebrow">TRANSIT in-house — Infrastructure Engineering</p>
            <ScrollFillTitle id="eng-hero-title">
              The invisible engine<span className="eng-fill-title__dot">.</span>
            </ScrollFillTitle>
            <p className="eng-hero__lede">
              TRANSIT engineers the systems beneath hospitality — networks, platforms, security,
              observability, edge hardware and intelligence — so that a property behaves as one
              quiet system, and a guest notices only the result.
            </p>
            <div className="eng-hero__own">
              <span className="eng-hero__ownlabel">The ownership philosophy</span>
              <p className="eng-hero__ownquote">{BRAND.ownership}</p>
            </div>
            <div className="eng-hero__actions">
              <Link className="eng-btn eng-btn--solid" href="https://www.transithospitality.in/enquiries">
                Discuss a property requirement
                <svg className="eng-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 8h13M9 3l5 5-5 5" />
                </svg>
              </Link>
              <a
                className="eng-btn eng-btn--ghost"
                href={BRAND.engineRoom.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Operating Solutions — transithospitality.services
              </a>
            </div>
          </div>
          <LiveStrip />
        </section>

        {/* ---------- Kinetic rows ---------- */}
        <section className="eng-kinetic" aria-label="Engineering vocabulary in motion">
          <p className="eng-sr-only">
            Engineering vocabulary: {KINETIC_A.concat(KINETIC_B, KINETIC_C).join(', ')}.
          </p>
          <KineticRow items={KINETIC_A} variant="outline" direction={1} speed={46} />
          <KineticRow items={KINETIC_B} variant="fill" direction={-1} speed={38} />
          <KineticRow items={KINETIC_C} variant="gold" direction={1} speed={30} />
        </section>

        {/* ---------- SEC. 01 — The operating model ---------- */}
        <section className="eng-section" id="model" aria-labelledby="eng-model-title">
          <div className="eng-shell">
            <Reveal className="eng-section__head">
              <span className="eng-section__num">SEC. 01</span>
              <h2 className="eng-section__title" id="eng-model-title">
                One ecosystem, engineered as one system
              </h2>
              <span className="eng-section__note">
                THE ONE-ECOSYSTEM THEORY
                <br />
                DRAWN TO SCALE: NONE — DRAWN TO TRUTH
              </span>
            </Reveal>
            <Reveal>
              <p className="eng-prose">
                TRANSIT does not assemble vendors around a property. The house engineers one
                operating ecosystem — hospitality, people, kitchens, commercial discipline and
                technology sharing a single standard — and infrastructure engineering is the
                discipline that keeps it behaving as one system rather than a bundle of parts.
              </p>
            </Reveal>
            <Reveal className="eng-draw">
              <div className="eng-model__stage">
                <EcosystemDiagram />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <dl className="eng-model__captions">
                <div className="eng-model__caption">
                  <dt>The owner</dt>
                  <dd>Provides the asset — the property, the estate, the operation.</dd>
                </div>
                <div className="eng-model__caption">
                  <dt>Transit</dt>
                  <dd>Provides the operating ecosystem — people, standards and the engineered systems beneath them.</dd>
                </div>
                <div className="eng-model__caption">
                  <dt>The guest</dt>
                  <dd>Experiences the result — and never has to see the engine.</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ---------- SEC. 02 — What the team engineers ---------- */}
        <section className="eng-section" id="services" aria-labelledby="eng-services-title">
          <div className="eng-shell">
            <Reveal className="eng-section__head">
              <span className="eng-section__num">SEC. 02</span>
              <h2 className="eng-section__title" id="eng-services-title">
                What the engineering team provides
              </h2>
              <span className="eng-section__note">
                SIX PROVISIONS
                <br />
                CAPABILITY STATEMENTS — NO DEPLOYMENTS CLAIMED
              </span>
            </Reveal>
            <div className="eng-plates">
              {SERVICES.map((service) => {
                const Art = service.art;
                return (
                  <Reveal key={service.fig} className="eng-draw">
                    <article className="eng-plate" tabIndex={0}>
                      <p className="eng-plate__fig">
                        <span>{service.fig}</span>
                        <span className="eng-plate__fignum">TRANSIT ENGINEERING</span>
                      </p>
                      <Art />
                      <h3 className="eng-plate__title">{service.title}</h3>
                      <p className="eng-plate__line">{service.line}</p>
                      <p className="eng-plate__tag">{service.tag}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- SEC. 03 — The operating rhythm ---------- */}
        <section className="eng-section eng-ops" id="operations" aria-labelledby="eng-ops-title">
          <div className="eng-shell">
            <Reveal className="eng-section__head">
              <span className="eng-section__num">SEC. 03</span>
              <h2 className="eng-section__title" id="eng-ops-title">
                The operating rhythm
              </h2>
              <span className="eng-section__note">
                THE MACHINE ROOM
                <br />
                CONCEPT RENDER — LIVE IN YOUR BROWSER
              </span>
            </Reveal>
            <Reveal>
              <p className="eng-prose">
                A stylised view of the discipline this team engineers towards: monitored systems,
                sealed backups, honest logs and steady sync. The panel below is running live in
                your browser right now — it is the rhythm, rendered; it is not a claim.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <OpsPanel />
            </Reveal>
          </div>
        </section>

        {/* ---------- SEC. 04 — The engineering discipline ---------- */}
        <section className="eng-section" id="discipline" aria-labelledby="eng-discipline-title">
          <div className="eng-shell">
            <Reveal className="eng-section__head">
              <span className="eng-section__num">SEC. 04</span>
              <h2 className="eng-section__title" id="eng-discipline-title">
                The engineering discipline
              </h2>
              <span className="eng-section__note">
                FIVE PRINCIPLES
                <br />
                THE HOUSE, EXPRESSED AS ENGINEERING
              </span>
            </Reveal>
            <Reveal>
              <ol className="eng-principles" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {PRINCIPLES.map((p) => (
                  <li key={p.n} className="eng-principle" tabIndex={0}>
                    <span className="eng-principle__n">{p.n}</span>
                    <span>
                      <span className="eng-principle__name">{p.name}</span>
                      <span className="eng-principle__line">{p.line}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ---------- SEC. 05 — Engagement ---------- */}
        <section className="eng-section" id="engage" aria-labelledby="eng-engage-title">
          <div className="eng-shell eng-engage__inner">
            <Reveal>
              <span className="eng-section__num">SEC. 05 — ENGAGE</span>
              <h2 className="eng-engage__title" id="eng-engage-title" style={{ marginTop: 18 }}>
                Bring the invisible engine to your property.
              </h2>
              <p className="eng-prose" style={{ marginTop: 22 }}>
                Whether you operate a hotel, a corporate campus or a private estate, the
                engineering conversation begins the same way — with the asset, the operation and
                the standard you expect it to be held to. The desk responds personally.
              </p>
              <div className="eng-engage__actions">
                <Link className="eng-btn eng-btn--solid" href="https://www.transithospitality.in/enquiries">
                  Discuss a property requirement
                  <svg className="eng-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M1 8h13M9 3l5 5-5 5" />
                  </svg>
                </Link>
                <a className="eng-btn eng-btn--ghost" href="mailto:info@transithospitality.com">
                  Write to the engineering desk
                </a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <dl className="eng-engage__card">
                <dt>The engineering desk</dt>
                <dd>
                  <a className="eng-engage__mail" href="mailto:info@transithospitality.com">
                    info@transithospitality.com
                  </a>
                </dd>
                <dt>The India enquiry desk</dt>
                <dd>
                  The operational enquiry desk of the house —{' '}
                  <Link href="https://www.transithospitality.in/enquiries">transithospitality.in/enquiries</Link>, operating
                  from the Bengaluru headquarters, established 2024.
                </dd>
                <dt>The global house</dt>
                <dd>
                  <a
                    href="https://transithospitality.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    transithospitality.com
                  </a>{' '}
                  — the single source of brand fact.
                </dd>
              </dl>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="eng-footer">
        <div className="eng-shell">
          <div className="eng-footer__grid">
            <div>
              <Wordmark />
              <p className="eng-footer__own">{BRAND.ownership}</p>
            </div>
            <nav aria-label="This document">
              <p className="eng-footer__heading">This document</p>
              <ul className="eng-footer__list">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a className="eng-footer__link" href={item.href}>
                      {item.label === 'Engage' ? 'Engage the desk' : item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="The ecosystem">
              <p className="eng-footer__heading">The ecosystem</p>
              <ul className="eng-footer__list">
                <li>
                  <a
                    className="eng-footer__link"
                    href={BRAND.globalHouse.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    TRANSIT Global Headquarters
                  </a>
                  <span className="eng-footer__ext">transithospitality.com</span>
                </li>
                <li>
                  <a
                    className="eng-footer__link"
                    href={BRAND.engineRoom.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Operating Solutions Division
                  </a>
                  <span className="eng-footer__ext">transithospitality.services</span>
                </li>
                <li>
                  <Link className="eng-footer__link" href="https://www.transithospitality.in/enquiries">
                    TRANSIT India — enquiry desk
                  </Link>
                  <span className="eng-footer__ext">transithospitality.in</span>
                </li>
              </ul>
            </nav>
          </div>

          <div className="eng-footer__pillars">
            <div className="eng-footer__pillarrow">
              {PILLARS.map((pillar) => (
                <span key={pillar.n} className="eng-footer__pillar">
                  <span className="eng-footer__pillar-n">{pillar.n}</span>
                  {pillar.name}
                </span>
              ))}
            </div>
          </div>

          <div className="eng-footer__base">
            <span>{BRAND.copyright} — Infrastructure Engineering</span>
            <span>Engineered in-house · part of one ecosystem</span>
            <span>© 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
