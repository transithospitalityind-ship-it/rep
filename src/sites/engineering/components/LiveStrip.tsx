'use client';

import { useEffect, useState } from 'react';

/**
 * LiveStrip — genuinely real-time figures under the hero: the reader's
 * local IST clock, the live session uptime and the actual viewport.
 * No invented telemetry — these are the only numbers on the page that
 * are allowed to call themselves live, and they are.
 */
export default function LiveStrip() {
  const [now, setNow] = useState<Date | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [viewport, setViewport] = useState('');

  useEffect(() => {
    const started = Date.now();
    setNow(new Date());

    const timer = window.setInterval(() => {
      setNow(new Date());
      setElapsed(Math.floor((Date.now() - started) / 1000));
    }, 1000);

    const onResize = () => setViewport(`${window.innerWidth}\u00D7${window.innerHeight}`);
    onResize();
    window.addEventListener('resize', onResize);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const time = now
    ? `${now.toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' })} IST`
    : '\u2014';

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  return (
    <div className="eng-live" role="group" aria-label="Live session figures">
      <div className="eng-live__row">
        <div className="eng-live__cell">
          <span className="eng-live__label">Local time — IST</span>
          <span className="eng-live__value">{time}</span>
        </div>
        <div className="eng-live__cell">
          <span className="eng-live__label">Session uptime</span>
          <span className="eng-live__value">
            {mm}:{ss}
          </span>
        </div>
        <div className="eng-live__cell">
          <span className="eng-live__label">Your viewport</span>
          <span className="eng-live__value">{viewport || '\u2014'}</span>
        </div>
        <div className="eng-live__cell">
          <span className="eng-live__label">Render mode</span>
          <span className="eng-live__value eng-live__value--accent">Static-first · no trackers</span>
        </div>
      </div>
    </div>
  );
}
