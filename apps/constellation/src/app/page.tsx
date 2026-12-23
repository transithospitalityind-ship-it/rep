import Link from 'next/link';
import { BRAND } from '@transit/brand';
import './index.css';

const HOUSES = [
  {
    path: 'https://transithospitality.eu/',
    domain: 'transithospitality.eu',
    name: 'The European Standard',
    role: 'European overview and partnership office — refined, restrained, institutionally credible. No office claimed, no standard asserted that is not practised.',
    accent: '#8C7442',
    paper: '#FBF9F4',
  },
  {
    path: 'https://transithospitality.in/',
    domain: 'transithospitality.in',
    name: 'TRANSIT India',
    role: 'The India operating presence — seven confirmed service cities, the six operating pillars, and the India enquiry desk.',
    accent: '#B08A3E',
    paper: '#FAF4EA',
  },
  {
    path: 'https://transithospitality.asia/',
    domain: 'transithospitality.asia',
    name: 'The Asia-Pacific Horizon',
    role: 'Regional introduction and partnership gateway — India-rooted, regionally minded, honest about what stands and what is ahead.',
    accent: '#22D3EE',
    paper: '#0A0F1E',
  },
  {
    path: 'https://transithospitality.co.in/',
    domain: 'transithospitality.co.in',
    name: 'The Identity Gateway',
    role: 'The protected official India address — a lightweight authenticity page routing visitors to the verified TRANSIT properties.',
    accent: '#A63A2E',
    paper: '#FBFBF8',
  },
];

const LIVE = [
  { domain: 'transithospitality.com', name: 'The Global House', role: 'The single source of brand fact — fifteen chapters of the house.', url: BRAND.globalHouse.url },
  { domain: 'transithospitality.services', name: 'The Engine Room', role: 'Services, ecosystem and delivery — the operating capability site.', url: BRAND.engineRoom.url },
];

export default function ConstellationIndex() {
  return (
    <div className="constellation">
      <header className="constellation__head">
        <p className="constellation__eyebrow">{BRAND.houseLine}</p>
        <h1 className="constellation__title">
          Six domains.<br />One house.
        </h1>
        <p className="constellation__lede">{BRAND.ownership}</p>
      </header>

      <section className="constellation__grid" aria-label="The four houses in build">

        {HOUSES.map((h) => (
          <a key={h.path} href={h.path} target="_blank" rel="noopener noreferrer" className="card" style={{ borderColor: h.accent }}>
            <span className="card__domain" style={{ color: h.accent }}>{h.domain}</span>
            <span className="card__name" style={{ background: h.paper, color: h.paper === '#0A0F1E' ? '#E6F6FF' : '#1C2433' }}>
              {h.name}
            </span>
            <span className="card__role">{h.role}</span>
            <span className="card__status">Open this house →</span>
          </a>
        ))}
      </section>

      <section className="constellation__live" aria-label="Live addresses">
        <p className="constellation__live-label">Already standing</p>
        <div className="constellation__live-row">
          {LIVE.map((l) => (
            <a key={l.domain} href={l.url} target="_blank" rel="noopener noreferrer" className="livecard">
              <span className="livecard__domain">{l.domain}</span>
              <span className="livecard__name">{l.name}</span>
              <span className="livecard__role">{l.role}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="constellation__division" aria-label="Inside the house">
        <p className="constellation__live-label">Inside the house</p>
        <Link href="/engineering" className="card card--division" style={{ borderColor: '#A5813F' }}>
          <span className="card__domain" style={{ color: '#A5813F' }}>transithospitality.com/engineering</span>
          <span className="card__name" style={{ background: '#F2EFE9', color: '#1B1A17' }}>
            The Invisible Engine
          </span>
          <span className="card__role">
            The in-house infrastructure engineering division — networks, platforms, security,
            observability, edge systems and intelligence, drawn as one drafting-room document
            with live figures and kinetic type.
          </span>
          <span className="card__status">Open the division →</span>
        </Link>
      </section>

      <section className="constellation__division" aria-label="The signature section">
        <p className="constellation__live-label">The signature section</p>
        <Link href="/house" className="card card--division" style={{ borderColor: '#CBA655' }}>
          <span className="card__domain" style={{ color: '#CBA655' }}>transithospitality.com/house</span>
          <span className="card__name" style={{ background: '#F4F1EA', color: '#242A27' }}>
            The House of Transit
          </span>
          <span className="card__role">
            The digital ecosystem directory — six domains introduced through one architectural
            hospitality-house experience. An elevation drawn on arrival, a walkable floorplan,
            six wings and the operating plates beneath the house.
          </span>
          <span className="card__status">Enter the house →</span>
        </Link>
      </section>

      <footer className="constellation__foot">
        <span>{BRAND.copyright} · © 2026</span>
        <span>{BRAND.descriptor}</span>
      </footer>
    </div>
  );
}
