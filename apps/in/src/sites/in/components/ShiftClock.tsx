'use client';

import { useEffect, useState } from 'react';

type Reading = { minutes: number; hhmm: string };

type Watch = {
  key: 'first' | 'second' | 'third';
  name: string;
  tagline: string;
  window: string;
  fromMinutes: number;
  toMinutes: number;
};

/**
 * The three watches of the Indian house, on a 24-hour dial read in
 * India Standard Time (Asia/Kolkata). Arc colors follow the site spec:
 * first watch ivory, second watch marigold, third watch ink.
 */
const WATCHES: readonly Watch[] = [
  {
    key: 'first',
    name: 'First watch',
    tagline: 'the opening rounds',
    window: '06:00–14:00',
    fromMinutes: 360,
    toMinutes: 840,
  },
  {
    key: 'second',
    name: 'Second watch',
    tagline: 'the guest hours',
    window: '14:00–22:00',
    fromMinutes: 840,
    toMinutes: 1320,
  },
  {
    key: 'third',
    name: 'Third watch',
    tagline: 'the night rounds',
    window: '22:00–06:00',
    fromMinutes: 1320,
    toMinutes: 1800,
  },
];

const CENTER = 80;
const ARC_RADIUS = 64;

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(r: number, fromDeg: number, toDeg: number): string {
  const [x0, y0] = polar(CENTER, CENTER, r, fromDeg);
  const [x1, y1] = polar(CENTER, CENTER, r, toDeg);
  const largeArc = toDeg - fromDeg > 180 ? 1 : 0;
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

/* Minutes of the day mapped onto a 24-hour dial: 0deg at midnight, 4 minutes per degree. */
const ARCS = {
  first: arcPath(ARC_RADIUS, 90, 210),
  second: arcPath(ARC_RADIUS, 210, 330),
  third: arcPath(ARC_RADIUS, 330, 450),
};

const TICKS = Array.from({ length: 24 }, (_, hour) => {
  const deg = (hour / 24) * 360;
  const major = hour % 6 === 0;
  const [x1, y1] = polar(CENTER, CENTER, 70, deg);
  const [x2, y2] = polar(CENTER, CENTER, major ? 77 : 74, deg);
  return { x1, y1, x2, y2, major, hour };
});

const NUMERALS = [
  { label: '00', x: CENTER, y: CENTER - 48 },
  { label: '06', x: CENTER + 48, y: CENTER },
  { label: '12', x: CENTER, y: CENTER + 48 },
  { label: '18', x: CENTER - 48, y: CENTER },
];

function readIST(): Reading {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const hourPart = parts.find((part) => part.type === 'hour')?.value ?? '0';
  const minutePart = parts.find((part) => part.type === 'minute')?.value ?? '0';
  const hour = Number(hourPart) % 24;
  const minute = Number(minutePart);
  return {
    minutes: hour * 60 + minute,
    hhmm: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
  };
}

function watchFor(minutes: number): Watch {
  if (minutes >= 360 && minutes < 840) return WATCHES[0];
  if (minutes >= 840 && minutes < 1320) return WATCHES[1];
  return WATCHES[2];
}

/**
 * ShiftClock — the house watch dial.
 * The server renders a neutral dial (hand at midnight, IST label); after
 * mount the hand reads the current IST time and the label names the watch.
 * No CSS animation is used, so prefers-reduced-motion is respected by design.
 */
export default function ShiftClock() {
  const [reading, setReading] = useState<Reading | null>(null);

  useEffect(() => {
    const read = () => setReading(readIST());
    read();
    const id = window.setInterval(read, 30000);
    return () => window.clearInterval(id);
  }, []);

  const current = reading ? watchFor(reading.minutes) : null;
  const handDeg = reading ? (reading.minutes / 1440) * 360 : 0;
  const [handX, handY] = polar(CENTER, CENTER, 52, handDeg);

  const watchLabel = current
    ? `${current.name} — ${current.tagline}`
    : 'The dial follows India Standard Time';
  const metaLabel = current && reading ? `${current.window} · ${reading.hhmm} IST` : 'IST';
  const ariaLabel = `Shift clock dial, India Standard Time${
    current ? ` — ${current.name}, ${current.window}` : ''
  }`;

  return (
    <div className="in-clock">
      <p className="in-clock__eyebrow">Shift clock</p>
      <svg className="in-clock__dial" viewBox="0 0 160 160" role="img" aria-label={ariaLabel}>
        <circle cx={CENTER} cy={CENTER} r={70} fill="none" stroke="var(--in-rule)" strokeWidth="1" />
        <path d={ARCS.first} fill="none" stroke="var(--in-rule)" strokeWidth="13" strokeLinecap="butt" />
        <path d={ARCS.first} fill="none" stroke="var(--in-ivory)" strokeWidth="10" strokeLinecap="butt" />
        <path d={ARCS.second} fill="none" stroke="var(--in-marigold)" strokeWidth="10" strokeLinecap="butt" />
        <path d={ARCS.third} fill="none" stroke="var(--in-ink)" strokeWidth="10" strokeLinecap="butt" />
        {TICKS.map((tick) => (
          <line
            key={tick.hour}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.major ? 'var(--in-recessed-strong)' : 'var(--in-rule)'}
            strokeWidth={tick.major ? 1.5 : 1}
          />
        ))}
        {NUMERALS.map((numeral) => (
          <text
            key={numeral.label}
            x={numeral.x}
            y={numeral.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="8.5"
            fill="var(--in-recessed-strong)"
          >
            {numeral.label}
          </text>
        ))}
        <line
          x1={CENTER}
          y1={CENTER}
          x2={handX}
          y2={handY}
          stroke={reading ? 'var(--in-ink)' : 'var(--in-recessed-strong)'}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity={reading ? 1 : 0.55}
        />
        <circle cx={CENTER} cy={CENTER} r="4.5" fill="var(--in-ivory)" stroke="var(--in-ink)" strokeWidth="1.5" />
      </svg>
      <p className="in-clock__watch">{watchLabel}</p>
      <p className="in-clock__meta">{metaLabel}</p>
      <ul className="in-clock__legend">
        {WATCHES.map((watch) => (
          <li key={watch.key}>
            <span className={`in-clock__dot in-clock__dot--${watch.key}`} aria-hidden="true" />
            <span>
              {watch.name} {watch.window}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
