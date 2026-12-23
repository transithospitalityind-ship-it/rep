'use client';

import { useEffect, useRef } from 'react';

/**
 * KineticRow — a marquee that reads the room. Base drift, plus a boost
 * and a slight skew proportional to live scroll velocity, so the type
 * physically reacts to the reader. Static (fully readable) when
 * prefers-reduced-motion is set or JS is absent: one server-rendered
 * segment always exists. Clones are aria-hidden; the original segment
 * stays reachable to assistive technology.
 */
export default function KineticRow({
  items,
  variant = 'fill',
  direction = 1,
  speed = 44,
}: {
  items: string[];
  variant?: 'outline' | 'fill' | 'gold';
  direction?: 1 | -1;
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const row = rowRef.current;
    if (!track || !row) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const seg = track.firstElementChild as HTMLElement | null;
    if (!seg) return;

    let segWidth = seg.getBoundingClientRect().width;
    let raf = 0;
    let offset = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let velocity = 0;
    let clones: HTMLElement[] = [];

    const build = () => {
      clones.forEach((c) => c.remove());
      clones = [];
      const containerWidth = row.clientWidth || window.innerWidth;
      const needed = Math.max(2, Math.ceil((containerWidth + segWidth) / segWidth) + 1);
      for (let i = 0; i < needed; i += 1) {
        const clone = seg.cloneNode(true) as HTMLElement;
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
        clones.push(clone);
      }
    };

    const measure = () => {
      segWidth = Math.max(seg.getBoundingClientRect().width, 1);
      build();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const y = window.scrollY;
      const inst = dt > 0 ? (y - lastY) / dt : 0;
      lastY = y;
      velocity += (inst - velocity) * Math.min(1, dt * 7);

      const boost = Math.min(Math.abs(velocity) * 0.14, 320);
      offset = (offset + (speed + boost) * dt) % segWidth;
      const skew = Math.max(-5, Math.min(5, -velocity * 0.011));
      const x = direction === 1 ? -offset : -(segWidth - offset);
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    measure();
    document.fonts?.ready.then(() => {
      segWidth = Math.max(seg.getBoundingClientRect().width, 1);
      build();
    });

    const ro = new ResizeObserver(() => {
      segWidth = Math.max(seg.getBoundingClientRect().width, 1);
      build();
    });
    ro.observe(row);

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      clones.forEach((c) => c.remove());
    };
  }, [items, direction, speed]);

  return (
    <div ref={rowRef} className={`house-kinetic__row house-kinetic__row--${variant}`}>
      <div ref={trackRef} className="house-kinetic__track">
        <span className="house-kinetic__seg">
          {items.map((item, i) => (
            <span key={item}>
              {i > 0 && <span className="house-kinetic__sep">·&nbsp;&nbsp;</span>}
              {item}
              {`\u00A0\u00A0`}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
