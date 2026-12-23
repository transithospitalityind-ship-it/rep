import type { CSSProperties } from 'react';

/**
 * Style helper for staggered SVG stroke draw-in. Inherited --d drives the
 * per-element delay in site.css (.house-draw [pathLength] rules). Plain
 * module — callable from server components.
 */
export const drawDelay = (n: number) => ({ '--d': n } as CSSProperties);
