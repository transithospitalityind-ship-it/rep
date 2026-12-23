'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * OpsPanel — the machine room. A live concept visualisation running in
 * the reader's browser: a throughput trace, engineering gauges and a
 * rolling operations log. It renders the rhythm the division engineers
 * towards; it deliberately claims no system, uptime or deployment.
 * Honesty note rendered in the panel footer, on the page itself.
 */

type LogLine = { time: string; msg: string; ok: boolean };

const SEED_POINTS = [
  0.42, 0.48, 0.45, 0.52, 0.58, 0.54, 0.5, 0.56, 0.62, 0.6, 0.55, 0.58,
  0.64, 0.68, 0.63, 0.6, 0.66, 0.7, 0.65, 0.61, 0.58, 0.62, 0.57, 0.6, 0.55, 0.52,
];

const LOG_SCRIPT: { msg: string; ok: boolean }[] = [
  { msg: 'EDGE NODE SYNC — OK', ok: true },
  { msg: 'OBSERVABILITY SWEEP — CLEAR', ok: false },
  { msg: 'ACCESS CONTROL HANDSHAKE — OK', ok: true },
  { msg: 'BACKUP SNAPSHOT — SEALED', ok: true },
  { msg: 'PMS INTEGRATION PATH — NOMINAL', ok: false },
  { msg: 'SURVEILLANCE RETENTION CHECK — OK', ok: true },
  { msg: 'CERTIFICATE WATCH — VALID', ok: false },
  { msg: 'FAILOVER PATH — STANDING BY', ok: true },
];

const istTime = (d: Date) =>
  d.toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' });

const CHART_W = 640;
const CHART_H = 240;
const N = SEED_POINTS.length;

const toPoints = (vals: number[]) =>
  vals
    .map((v, i) => `${(20 + (i * (CHART_W - 40)) / (N - 1)).toFixed(1)},${(214 - v * 176).toFixed(1)}`)
    .join(' ');

const toArea = (vals: number[]) =>
  `20,214 ${toPoints(vals)} ${CHART_W - 20},214`;

export default function OpsPanel() {
  const [points, setPoints] = useState<number[]>(SEED_POINTS);
  const [gauges, setGauges] = useState({ sync: 0.93, load: 0.41, sweep: 0.82 });
  const [log, setLog] = useState<LogLine[]>([]);
  const logIndex = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setLog([{ time: istTime(new Date()), msg: LOG_SCRIPT[0].msg, ok: LOG_SCRIPT[0].ok }]);
    logIndex.current = 1;

    const trace = window.setInterval(() => {
      setPoints((prev) => {
        const last = prev[prev.length - 1];
        const drift = (Math.random() - 0.5) * 0.16;
        const pull = (0.58 - last) * 0.12;
        const next = Math.min(0.94, Math.max(0.08, last + drift + pull));
        return [...prev.slice(1), next];
      });
      setGauges(({ sync, load, sweep }) => ({
        sync: Math.min(0.99, Math.max(0.86, sync + (Math.random() - 0.5) * 0.04)),
        load: Math.min(0.78, Math.max(0.16, load + (Math.random() - 0.5) * 0.09)),
        sweep: Math.min(0.97, Math.max(0.55, sweep + (Math.random() - 0.5) * 0.06)),
      }));
    }, 700);

    const logger = window.setInterval(() => {
      const entry = LOG_SCRIPT[logIndex.current % LOG_SCRIPT.length];
      logIndex.current += 1;
      setLog((prev) => [{ time: istTime(new Date()), msg: entry.msg, ok: entry.ok }, ...prev].slice(0, 6));
    }, 2600);

    return () => {
      window.clearInterval(trace);
      window.clearInterval(logger);
    };
  }, []);

  const pct = (v: number) => `${Math.round(v * 100)}%`;

  return (
    <figure className="eng-ops__panel" aria-label="Live concept visualisation of the operating rhythm">
      <div className="eng-ops__bar">
        <span>THE MACHINE ROOM — CONCEPT RENDER</span>
        <span className="eng-ops__bar-status">
          <span className="eng-status-dot" />
          LIVE IN YOUR BROWSER
        </span>
      </div>

      <div className="eng-ops__grid">
        <div className="eng-ops__chart">
          <svg
            className="eng-ops__chart-svg"
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            role="img"
            aria-label="Throughput trace, concept data"
          >
            {[46, 96, 146, 196].map((y) => (
              <line key={y} className="eng-ops__chart-grid" x1="20" x2={CHART_W - 20} y1={y} y2={y} />
            ))}
            <text className="eng-ops__chart-label" x="20" y="26">
              THROUGHPUT — CONCEPT DATA
            </text>
            <text className="eng-ops__chart-label" x={CHART_W - 20} y="26" textAnchor="end">
              700 MS TICK
            </text>
            <polygon className="eng-ops__chart-area" points={toArea(points)} />
            <polyline className="eng-ops__chart-line" points={toPoints(points)} />
          </svg>
        </div>

        <div className="eng-ops__side">
          <div className="eng-ops__gauges">
            <div className="eng-gauge">
              <div className="eng-gauge__head">
                <span>Sync integrity</span>
                <span className="eng-gauge__value">{pct(gauges.sync)}</span>
              </div>
              <div className="eng-gauge__track">
                <div className="eng-gauge__fill" style={{ width: pct(gauges.sync) }} />
              </div>
            </div>
            <div className="eng-gauge">
              <div className="eng-gauge__head">
                <span>Edge load</span>
                <span className="eng-gauge__value">{pct(gauges.load)}</span>
              </div>
              <div className="eng-gauge__track">
                <div className="eng-gauge__fill" style={{ width: pct(gauges.load) }} />
              </div>
            </div>
            <div className="eng-gauge">
              <div className="eng-gauge__head">
                <span>Observability sweep</span>
                <span className="eng-gauge__value">{pct(gauges.sweep)}</span>
              </div>
              <div className="eng-gauge__track">
                <div className="eng-gauge__fill" style={{ width: pct(gauges.sweep) }} />
              </div>
            </div>
          </div>

          <div className="eng-ops__log" aria-live="off">
            {log.length === 0 && <div className="eng-ops__log-line">AWAITING FIRST SWEEP…</div>}
            {log.map((line, i) => (
              <div key={`${line.time}-${i}`} className="eng-ops__log-line">
                <span className="eng-ops__log-time">{line.time}</span>
                <span className={`eng-ops__log-msg${line.ok ? ' eng-ops__log-msg--ok' : ''}`}>{line.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="eng-ops__foot">
        Illustrative visualisation — no system, uptime or deployment is claimed by this panel
      </figcaption>
    </figure>
  );
}
