import type { ComponentType, CSSProperties } from 'react';
import { BRAND, PILLARS, SIX_OPERATING_PILLARS, Wordmark } from '../../brand/brand';
import Reveal from '@/sites/house/components/Reveal';
import KineticRow from '@/sites/house/components/KineticRow';
import FillTitle from '@/sites/house/components/FillTitle';
import Facade from '@/sites/house/components/Facade';
import {
  MotifCom,
  MotifServices,
  MotifIn,
  MotifAsia,
  MotifEu,
  MotifCoin,
  MOTIF_CAPTIONS,
} from '@/sites/house/components/Motifs';
import {
  PlateProperty,
  PlatePeople,
  PlateGuestOps,
  PlateFnB,
  PlateBrand,
  PlateTech,
} from '@/sites/house/components/Plates';

/**
 * THE HOUSE OF TRANSIT — the digital ecosystem directory.
 *
 * A signature section of the global house: one architectural experience
 * that introduces the six official TRANSIT domains. Content follows the
 * ecosystem blueprint and the honesty doctrine of docs/spec/00-dna.md:
 * the floorplan is an architectural metaphor for digital destinations —
 * never a map of offices; no offices, registrations or certifications
 * are invented anywhere on the page.
 */

type MotifComponent = ComponentType<{ className?: string }>;

type Destination = {
  key: string;
  no: string;
  compass: string;
  identity: string;
  domain: string;
  url: string;
  role: string;
  accent: string;
  accentText: string;
  tint: string;
  cta: string;
  body: string;
  motif: MotifComponent;
  cities?: string;
};

const DESTINATIONS: Destination[] = [
  {
    key: 'com',
    no: '01',
    compass: 'The North Wing',
    identity: 'THE HOUSE',
    domain: 'transithospitality.com',
    url: 'https://transithospitality.com/',
    role: 'Primary Global Headquarters',
    accent: '#CBA655',
    accentText: '#7E611F',
    tint: 'rgba(203, 166, 85, 0.12)',
    cta: 'ENTER THE HOUSE',
    body:
      'The heart of TRANSIT. Discover our identity, philosophy, people and the wider world of hospitality, property and estate stewardship. As the central corporate identity of the company, the global house carries the philosophy, the leadership, the corporate information and the overall brand presence — the reference against which every other destination is read.',
    motif: MotifCom,
  },
  {
    key: 'services',
    no: '02',
    compass: 'The East Wing',
    identity: 'THE OPERATING STANDARD',
    domain: 'transithospitality.services',
    url: 'https://transithospitality.services/',
    role: 'B2B Services & Operating Solutions',
    accent: '#246454',
    accentText: '#246454',
    tint: 'rgba(36, 100, 84, 0.10)',
    cta: 'EXPLORE OUR SERVICES',
    body:
      'Explore the operating capabilities, service solutions and professional support through which TRANSIT helps properties and organisations deliver exceptional experiences. This is the room where the house shows its work: hospitality services, property operations, facility management, staffing capabilities and corporate proposals, set out with professional clarity.',
    motif: MotifServices,
  },
  {
    key: 'in',
    no: '03',
    compass: 'The South-East Wing',
    identity: 'THE REGIONAL HOUSE',
    domain: 'transithospitality.in',
    url: 'https://transithospitality.in/',
    role: 'India Operations & Regional Presence',
    accent: '#B86F52',
    accentText: '#99512F',
    tint: 'rgba(184, 111, 82, 0.11)',
    cta: 'ENQUIRE WITH TRANSIT INDIA',
    body:
      'The regional house of TRANSIT in India — where rootedness, warmth and human connection become operating reality. Property and facility management, people and talent, guest operations, food and beverage, commercial and brand, and technology and intelligence, arranged around the requirements of Indian properties and organisations.',
    motif: MotifIn,
    cities: 'CONFIRMED SERVICE CITIES — BENGALURU · MUMBAI · DELHI · NOIDA · GURUGRAM · CHENNAI · HYDERABAD',
  },
  {
    key: 'asia',
    no: '04',
    compass: 'The North-West Wing',
    identity: 'THE HORIZON',
    domain: 'transithospitality.asia',
    url: 'https://transithospitality.asia/',
    role: 'Asia-Pacific Perspectives & Partnerships',
    accent: '#3E7C88',
    accentText: '#2E6069',
    tint: 'rgba(62, 124, 136, 0.11)',
    cta: 'EXPLORE A PARTNERSHIP',
    body:
      'A room that faces the sea. THE HORIZON is the TRANSIT perspective on the Asia–Pacific: connectivity, outlook and regional possibility, drawn honestly. India stands as the confirmed operating foundation of the house; owners and operators across the region are invited to begin with conversation — as partnership, not presumption.',
    motif: MotifAsia,
  },
  {
    key: 'eu',
    no: '05',
    compass: 'The South-West Wing',
    identity: 'THE EUROPEAN PERSPECTIVE',
    domain: 'transithospitality.eu',
    url: 'https://transithospitality.eu/',
    role: 'European Perspectives & Institutional Dialogue',
    accent: '#69798D',
    accentText: '#4E5D75',
    tint: 'rgba(105, 121, 141, 0.11)',
    cta: 'DISCUSS A PARTNERSHIP',
    body:
      'Precision, discretion and clarity — the European room of the house is drawn in slate. It is a calm, institutional register for dialogue on hospitality operations, asset stewardship and long-term partnership. Nothing is claimed here that is not practised elsewhere in the house; every conversation begins from the operating truth of TRANSIT.',
    motif: MotifEu,
  },
  {
    key: 'coin',
    no: '06',
    compass: 'The South Wing',
    identity: 'THE OFFICIAL INDIA IDENTITY',
    domain: 'transithospitality.co.in',
    url: 'https://transithospitality.co.in/',
    role: 'Identity, Protection & Continuity',
    accent: '#7D4651',
    accentText: '#7D4651',
    tint: 'rgba(125, 70, 81, 0.10)',
    cta: 'ENTER THE GATEWAY',
    body:
      'The seal of the house in India. transithospitality.co.in is the protected, official India address of TRANSIT — an identifier that affirms the name, marks authenticity and guides every visitor faithfully to the verified regional house. Identity, protection, continuity and trust, held in heritage burgundy.',
    motif: MotifCoin,
  },
];

const PLATES = [
  { art: PlateProperty },
  { art: PlatePeople },
  { art: PlateGuestOps },
  { art: PlateFnB },
  { art: PlateBrand },
  { art: PlateTech },
];

const roomVars = (d: Destination) =>
  ({
    '--room-accent': d.accent,
    '--room-text': d.accentText,
    '--room-tint': d.tint,
  }) as CSSProperties;

const roomShortCompass: Record<string, string> = {
  com: 'North Wing',
  services: 'East Wing',
  in: 'South-East Wing',
  asia: 'North-West Wing',
  eu: 'South-West Wing',
  coin: 'South Wing',
};

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function HouseHeader() {
  return (
    <header className="house-head">
      <div className="house-head__brand">
        <Wordmark />
      </div>
      <nav className="house-nav" aria-label="The house">
        <a href="#floorplan" data-optional>
          The Floorplan
        </a>
        <a href="#wings" data-optional>
          The Wings
        </a>
        <a href="#architecture" data-optional>
          The Architecture
        </a>
        <a href={BRAND.globalHouse.url} target="_blank" rel="noopener noreferrer">
          Global House ↗
        </a>
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero — 01 The Entrance                                              */
/* ------------------------------------------------------------------ */

function HouseHero() {
  return (
    <section className="house-hero house-shell" aria-label="The entrance">
      <p className="house-hero__meta">
        <span>The House of Transit</span>
        <span className="house-hero__meta-rule" aria-hidden="true" />
        <span>A signature section of the global house</span>
      </p>
      <FillTitle>
        A HOUSE BUILT AROUND HOSPITALITY<span className="house-dot">.</span>
      </FillTitle>
      <p className="house-hero__lede">
        A connected world of hospitality, property and estate stewardship. Discover the different
        destinations through which TRANSIT brings its capabilities, regional perspectives and
        operating philosophy together.
      </p>

      <Reveal className="house-facade-wrap house-draw">
        <Facade />
        <div className="house-facade-caption">
          <span>Fig. 00 — The elevation of the house</span>
          <span>Drawn on arrival</span>
          <a href="#floorplan">Walk the plan ↓</a>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Floorplan — 02                                                      */
/* ------------------------------------------------------------------ */

function Floorplan() {
  return (
    <section id="floorplan" className="house-section house-shell" aria-labelledby="floorplan-title">
      <Reveal>
        <p className="house-overline">02 — The Floorplan</p>
        <h2 id="floorplan-title" className="house-h2">
          Six rooms. One architectural language.
        </h2>
        <p className="house-lede">
          The visitor arrives at a central entrance. From here, six carefully defined spaces open
          around the plan — each with its own personality, atmosphere and purpose. The shared walls
          represent TRANSIT; the accents, motifs and contents belong to each destination.
        </p>
        <p className="house-note">
          The plan is an architectural reading of the TRANSIT digital ecosystem. It maps
          destinations, not offices — where TRANSIT operates is stated plainly in each wing.
        </p>
      </Reveal>

      <Reveal className="house-plan-wrap" delay={120}>
        <div className="house-plan" role="group" aria-label="The floorplan of the digital ecosystem — six rooms around a central arrival hall">
          {DESTINATIONS.map((d) => (
            <a
              key={d.key}
              href={`#wing-${d.key}`}
              className={`house-room house-room--${d.key}`}
              style={roomVars(d)}
              aria-label={`Destination ${d.no} — ${d.identity}, ${d.domain}, the ${roomShortCompass[d.key]}. Read the wing below.`}
            >
              <span className="house-room__head">
                <span className="house-room__no">{d.no}</span>
                <span>{roomShortCompass[d.key]}</span>
              </span>
              <d.motif className="house-room__motif" />
              <span className="house-room__name">{d.identity}</span>
              <span className="house-room__domain">{d.domain}</span>
              <span className="house-room__cta">Read the wing ↓</span>
            </a>
          ))}

          <div className="house-plan__arrival" aria-label="The arrival hall — you are here">
            <p className="house-plan__arrival-label">You are here</p>
            <p className="house-plan__arrival-name">The Arrival Hall</p>
            <svg
              className="house-plan__arrival-mark"
              viewBox="0 0 34 18"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path d="M1 17 V9 A16 8 0 0 1 33 9 V17" />
              <path d="M1 17 H33" />
              <path d="M17 17 V11" strokeWidth={1.1} />
            </svg>
          </div>

          <div className="house-plan__wall house-plan__wall--west" aria-hidden="true">
            <span>South elevation</span>
          </div>
          <div className="house-plan__wall house-plan__wall--east" aria-hidden="true">
            <span>Service passage</span>
          </div>
        </div>

        <div className="house-plan-scale">
          <span>Plan — the TRANSIT digital ecosystem</span>
          <span>Drawn not to scale</span>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Wings — 03                                                          */
/* ------------------------------------------------------------------ */

function Wing({ d, layout }: { d: Destination; layout: 'grand' | 'a' | 'b' }) {
  const Motif = d.motif;
  const wingClass =
    layout === 'grand'
      ? 'house-wing house-wing--grand'
      : layout === 'a'
        ? 'house-wing house-wing--split-a'
        : 'house-wing house-wing--split-b';

  return (
    <article id={`wing-${d.key}`} className={wingClass} style={roomVars(d)} aria-label={`Destination ${d.no} — ${d.identity}`}>
      <div className="house-wing__copy">
        <p className="house-wing__kicker">
          <span className="house-wing__no">{d.no}</span>
          <span className="house-wing__compass">{d.compass}</span>
          <span>{d.domain}</span>
        </p>
        <h3 className="house-wing__name">{d.identity}</h3>
        <p className="house-wing__role">{d.role}</p>
        <p className="house-wing__body">{d.body}</p>
        {d.cities && <p className="house-wing__cities">{d.cities}</p>}
        <div className="house-wing__actions">
          <a
            className="house-cta"
            href={d.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${d.cta} — opens ${d.domain} in a new tab`}
          >
            {d.cta} ↗
          </a>
          <span className="house-wing__domain">{d.domain}</span>
        </div>
      </div>

      <Reveal className="house-wing__figure house-draw" delay={80}>
        <Motif className="house-wing__motif" />
        <span className="house-wing__figcaption">
          <strong>{MOTIF_CAPTIONS[d.key]}</strong>
          The motif of destination {d.no}
        </span>
      </Reveal>
    </article>
  );
}

function Wings() {
  const layouts: Array<'grand' | 'a' | 'b'> = ['grand', 'a', 'b', 'a', 'b', 'a'];
  return (
    <section id="wings" className="house-section house-shell house-section--flush-top" aria-labelledby="wings-title">
      <Reveal>
        <p className="house-overline">03 — The Six Wings</p>
        <h2 id="wings-title" className="house-h2">
          Different destinations. Distinct perspectives. One enduring commitment to hospitality.
        </h2>
        <p className="house-lede">
          Each wing keeps its own identity, content direction and independent development. The
          shared architectural language is TRANSIT. Colour is never the only sign — every wing is
          named, described, marked with its own motif and reachable through its own link.
        </p>
      </Reveal>

      <div className="house-wings-stack">
        {DESTINATIONS.map((d, i) => (
          <Reveal key={d.key} delay={40}>
            <Wing d={d} layout={layouts[i]} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Architecture — 04                                                   */
/* ------------------------------------------------------------------ */

function Architecture() {
  return (
    <section id="architecture" className="house-section house-shell house-section--flush-top" aria-labelledby="architecture-title">
      <Reveal>
        <p className="house-overline">04 — The Architecture</p>
        <h2 id="architecture-title" className="house-h2">
          One house, one ecosystem.
        </h2>
        <p className="house-lede">
          The wings differ; the engineering does not. Beneath every destination runs the same
          operating philosophy — the quiet infrastructure that lets a property simply be
          hospitable.
        </p>
      </Reveal>

      <Reveal className="house-tenet" delay={80}>
        <div className="house-tenet__row">
          <span className="house-tenet__who">The Owner</span>
          <p className="house-tenet__line">The owner provides the asset.</p>
        </div>
        <div className="house-tenet__row">
          <span className="house-tenet__who">TRANSIT</span>
          <p className="house-tenet__line">TRANSIT provides the operating ecosystem.</p>
        </div>
        <div className="house-tenet__row">
          <span className="house-tenet__who">The Guest</span>
          <p className="house-tenet__line">The guest experiences the result.</p>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <p className="house-comp__title" style={{ marginTop: 'clamp(44px, 6vw, 72px)' }}>
          The operating pillars — the services beneath the house, drawn as plates
        </p>
        <div className="house-frieze">
          {SIX_OPERATING_PILLARS.map((pillar, i) => {
            const Art = PLATES[i].art;
            return (
              <Reveal key={pillar.n} className="house-plate house-draw" delay={i * 60}>
                <span className="house-plate__label">
                  <span>Plate {pillar.n}</span>
                  <span>Pillar</span>
                </span>
                <Art />
                <h3 className="house-plate__name">{pillar.name}</h3>
                <p className="house-plate__line">{pillar.line}</p>
              </Reveal>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="house-comp" delay={100}>
        <p className="house-comp__title">The composition — how the colour is held</p>
        <div className="house-comp__bar" role="img" aria-label="Composition bar: 70 percent shared architectural foundation in ivory and stone, 20 percent destination identity in six controlled accents, 10 percent champagne-gold illumination">
          <div className="house-comp__foundation" />
          <div className="house-comp__identity" aria-hidden="true">
            {DESTINATIONS.map((d) => (
              <span key={d.key} style={{ background: d.accent }} />
            ))}
          </div>
          <div className="house-comp__illumination" />
        </div>
        <div className="house-comp__labels">
          <span>
            <strong>70% — Shared foundation.</strong> Warm ivory, deep charcoal, soft stone: the
            walls of the house.
          </span>
          <span>
            <strong>20% — Identity.</strong> Six controlled accents, one per room.
          </span>
          <span className="house-comp__label-10">
            <strong>10% — Light.</strong> Champagne gold: arrival, hover, illumination.
          </span>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Threshold — 05                                                      */
/* ------------------------------------------------------------------ */

function Threshold() {
  return (
    <section id="threshold" className="house-section house-shell house-section--flush-top house-threshold" aria-labelledby="threshold-title">
      <Reveal>
        <p className="house-overline">05 — The Threshold</p>
        <h2 id="threshold-title" className="house-h2">
          The entrance is always open.
        </h2>
        <p className="house-lede">
          Different destinations. Distinct perspectives. One enduring commitment to hospitality.
          Choose a door — the house will do the rest.
        </p>
      </Reveal>

      <Reveal className="house-corridor-wrap" delay={100}>
        <div className="house-corridor">
          {DESTINATIONS.map((d, i) => (
            <a
              key={d.key}
              className="house-door"
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              style={roomVars(d)}
              aria-label={`${d.identity} — ${d.domain}. Opens in a new tab.`}
            >
              <span className="house-door__dot" aria-hidden="true" />
              <span className="house-door__domain">
                {String(i + 1).padStart(2, '0')} · {d.domain}
              </span>
              <span className="house-door__name">{d.identity}</span>
              <span className="house-door__role">{d.role}</span>
            </a>
          ))}
        </div>
        <p className="house-house-note">
          transithospitality.com remains the global headquarters and the primary brand reference of
          TRANSIT. The six destinations keep their own identity, content direction and independent
          development — the shared walls remain the house.
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function HouseFooter() {
  return (
    <footer className="house-foot">
      <div className="house-foot__inner house-shell">
        <div className="house-foot__grid">
          <div>
            <Wordmark />
          </div>
          <div className="house-foot__pillars" aria-label="The four pillars of the house">
            {PILLARS.map((p) => (
              <div key={p.n} className="house-foot__pillar">
                <span className="n">{p.n}</span>
                <span className="name">{p.name}</span>
                <span className="line">{p.line}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="house-foot__legal">
          <span>{BRAND.copyright} · © 2026</span>
          <span>The House of Transit — the digital ecosystem directory</span>
          <a href={BRAND.globalHouse.url} target="_blank" rel="noopener noreferrer">
            {BRAND.globalHouse.domain} ↗
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HouseOfTransitPage() {
  return (
    <>
      <a className="house-skip" href="#main">
        Skip to the house
      </a>
      <HouseHeader />
      <main id="main">
        <HouseHero />
        <KineticRow
          items={[
            'DIFFERENT DESTINATIONS',
            'DISTINCT PERSPECTIVES',
            'ONE ENDURING COMMITMENT TO HOSPITALITY',
          ]}
          variant="fill"
          direction={1}
          speed={46}
        />
        <Floorplan />
        <KineticRow
          items={['HOSPITALITY', 'PROPERTY', 'ESTATE STEWARDSHIP']}
          variant="outline"
          direction={-1}
          speed={40}
        />
        <Wings />
        <Architecture />
        <Threshold />
      </main>
      <HouseFooter />
    </>
  );
}
