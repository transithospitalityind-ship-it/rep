'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * FillTitle — the hero statement begins life as an outline drawing and
 * fills with ink as the page settles: a measured ink sweep, ending with
 * the champagne-gold full stop landing last. Without JS the title is
 * simply filled (progressive enhancement); with prefers-reduced-motion
 * it stays filled.
 */
export default function FillTitle({
  children,
  id,
  className = '',
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.classList.add('house-fill-title--js');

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
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        el.classList.add('is-filled');
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <h1 ref={ref} id={id} className={`house-fill-title ${className}`.trim()}>
      {children}
    </h1>
  );
}
