'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * ScrollFillTitle — the hero statement begins life as an outline drawing
 * and fills with ink as the page settles: a measured ink sweep, ending
 * with the gold full stop landing last. Without JS the title is simply
 * filled (progressive enhancement); with prefers-reduced-motion it
 * stays filled.
 */
export default function ScrollFillTitle({
  children,
  id,
}: {
  children: ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.classList.add('eng-fill-title--js');

    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const setFill = (p: number) => {
      el.style.setProperty('--fill', `${(Math.min(1, Math.max(0, p)) * 100).toFixed(1)}%`);
    };

    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setFill(ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <h1 ref={ref} id={id} className="eng-fill-title eng-hero__title">
      {children}
    </h1>
  );
}
