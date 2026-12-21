'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Draw the [pathLength] strokes inside a house-draw wrapper, staggered by
 * the inherited --d index. Uses the Web Animations API rather than a CSS
 * transition: stylesheet transitions on stroke-dashoffset stall in some
 * engines, while WAAPI animates deterministically. A timeout holds the
 * final state even if the animation machinery is unavailable.
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function drawStrokes(root: HTMLElement) {
  const strokes = root.querySelectorAll<SVGElement>('[pathLength]');
  strokes.forEach((node) => {
    const d = parseFloat(getComputedStyle(node).getPropertyValue('--d')) || 0;
    const delay = d * 120;
    const duration = 1100;

    try {
      const anim = node.animate(
        [{ strokeDashoffset: '1px' }, { strokeDashoffset: '0px' }],
        { duration, delay, easing: EASE, fill: 'forwards' },
      );
      anim.onfinish = () => {
        node.style.strokeDashoffset = '0px';
        anim.cancel();
      };
    } catch {
      // WAAPI unavailable — the timeout below still draws the stroke.
    }

    window.setTimeout(() => {
      node.style.strokeDashoffset = '0px';
    }, delay + duration + 120);
  });

  // Insurance for the fills and annotations: whatever happens to the CSS
  // transition machinery, they must end visible.
  const fades = root.querySelectorAll<HTMLElement>('.house-fade');
  fades.forEach((node) => {
    const d = parseFloat(getComputedStyle(node).getPropertyValue('--d')) || 0;
    window.setTimeout(() => {
      node.style.opacity = '1';
    }, d * 120 + 1500);
  });
}

/**
 * Reveal — progressive enhancement wrapper. Server render keeps content
 * fully visible (no-JS safe); when JS mounts, the element fades and rises
 * once as it approaches the viewport. Also drives SVG draw-in: pass
 * className="house-draw" and the contained [pathLength] strokes draw in,
 * then the .house-fade fills settle into place.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.classList.add('house-reveal--js');
    if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-in');
            drawStrokes(el);
            io.disconnect();
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -7% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
