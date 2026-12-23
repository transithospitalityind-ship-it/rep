import type { ReactNode } from 'react';
import { drawDelay } from './draw';

/**
 * THE PLATES — six original drafting illustrations of the operating
 * pillars: the services the infrastructure of the house provides.
 * Rendered beside SIX_OPERATING_PILLARS (imported verbatim from the
 * brand module). Strokes draw in via [pathLength]; fills settle after
 * (.house-fade) and lift on plate hover.
 *
 * Capability statements only — the plates illustrate disciplines, never
 * deployments, clients or places.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const fade = (fill: string, opacity: number, d: number) => ({
  fill,
  fillOpacity: opacity,
  stroke: 'none',
  className: 'house-fade',
  style: drawDelay(d),
});

export type PlateProps = { className?: string };

function PlateSvg({ className, label, children }: PlateProps & { label: string; children: ReactNode }) {
  return (
    <svg
      className={`house-plate-art${className ? ` ${className}` : ''}`}
      viewBox="0 0 220 150"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

/* PLATE 01 — Property & Facility Management: the gabled building, measured. */
export function PlateProperty({ className }: PlateProps) {
  return (
    <PlateSvg className={className} label="Drafting plate: a gabled building with chimney, door, windows and a dimension line">
      <path d="M18 126 H202" pathLength={1} strokeWidth={1.4} style={drawDelay(0)} />
      <path d="M52 126 V64 L110 32 L168 64 V126" pathLength={1} style={drawDelay(1)} />
      <path d="M138 44 V30 H150 V52" pathLength={1} strokeWidth={1.4} style={drawDelay(2)} />
      <path d="M98 126 V100 Q98 88 110 88 Q122 88 122 100 V126" pathLength={1} strokeWidth={1.4} style={drawDelay(3)} />
      <path d="M66 80 H86 V100 H66 Z M66 90 H86" pathLength={1} strokeWidth={1.2} style={drawDelay(4)} />
      <path d="M134 80 H154 V100 H134 Z M134 90 H154" pathLength={1} strokeWidth={1.2} style={drawDelay(4)} />
      <path d="M52 140 H168 M52 136 V144 M168 136 V144 M110 138 V142" pathLength={1} strokeWidth={1} style={drawDelay(5)} />
      <path d="M52 64 L110 32 L168 64 Z" {...fade('#DAD3C6', 0.4, 4)} />
      <path d="M98 126 V100 Q98 88 110 88 Q122 88 122 100 V126 Z" {...fade('#242A27', 0.1, 5)} />
    </PlateSvg>
  );
}

/* PLATE 02 — People & Talent Management: the host and the guest. */
export function PlatePeople({ className }: PlateProps) {
  return (
    <PlateSvg className={className} label="Drafting plate: two figures, one wearing a service bowtie, standing on a plinth line">
      <path d="M18 126 H202" pathLength={1} strokeWidth={1.4} style={drawDelay(0)} />
      <circle cx={86} cy={54} r={11} pathLength={1} style={drawDelay(1)} />
      <path d="M86 65 V104 M86 74 L70 92 M86 74 L102 92 M86 104 L76 126 M86 104 L96 126" pathLength={1} strokeWidth={1.5} style={drawDelay(2)} />
      <path d="M86 68 L78 63 V73 Z M86 68 L94 63 V73 Z" pathLength={1} strokeWidth={1.2} style={drawDelay(3)} />
      <circle cx={134} cy={58} r={10} pathLength={1} style={drawDelay(4)} />
      <path d="M134 68 V102 M134 76 L120 94 M134 76 L148 94 M134 102 L126 126 M134 102 L142 126" pathLength={1} strokeWidth={1.5} style={drawDelay(5)} />
      <path d="M62 132 H158 M62 128 V132 M158 128 V132" pathLength={1} strokeWidth={1} style={drawDelay(6)} />
      <path d="M75 54 A11 11 0 0 1 97 54 Z" {...fade('#DAD3C6', 0.4, 3)} />
      <path d="M86 68 L78 63 V73 Z M86 68 L94 63 V73 Z" {...fade('#CBA655', 0.5, 5)} />
      <path d="M124 58 A10 10 0 0 1 144 58 Z" {...fade('#DAD3C6', 0.4, 6)} />
    </PlateSvg>
  );
}

/* PLATE 03 — Hotel & Guest Operations: the reception bell and the key. */
export function PlateGuestOps({ className }: PlateProps) {
  return (
    <PlateSvg className={className} label="Drafting plate: a reception bell with its dome, plunger and ring, beside a guest key">
      <path d="M18 126 H202" pathLength={1} strokeWidth={1.4} style={drawDelay(0)} />
      <path d="M64 100 A40 34 0 0 1 144 100" pathLength={1} style={drawDelay(1)} />
      <path d="M56 100 H152" pathLength={1} strokeWidth={1.6} style={drawDelay(2)} />
      <path d="M50 108 H158 M44 118 H164" pathLength={1} strokeWidth={1.2} style={drawDelay(3)} />
      <path d="M104 66 V52" pathLength={1} strokeWidth={1.6} style={drawDelay(4)} />
      <circle cx={104} cy={47} r={6} pathLength={1} strokeWidth={1.5} style={drawDelay(4)} />
      <path d="M94 36 A14 14 0 0 1 114 36" pathLength={1} strokeWidth={1.1} style={drawDelay(5)} />
      <circle cx={168} cy={78} r={10} pathLength={1} strokeWidth={1.5} style={drawDelay(6)} />
      <path d="M168 88 V114 M168 104 H178 M168 112 H176" pathLength={1} strokeWidth={1.4} style={drawDelay(7)} />
      <path d="M64 100 A40 34 0 0 1 144 100 Z" {...fade('#DAD3C6', 0.32, 4)} />
      <circle cx={168} cy={78} r={10} {...fade('#CBA655', 0.3, 8)} />
    </PlateSvg>
  );
}

/* PLATE 04 — Food & Beverage Management: the cloche in service. */
export function PlateFnB({ className }: PlateProps) {
  return (
    <PlateSvg className={className} label="Drafting plate: a cloche dome with steam curls on a tray, flanked by fork and knife">
      <path d="M18 126 H202" pathLength={1} strokeWidth={1.4} style={drawDelay(0)} />
      <path d="M40 108 H180" pathLength={1} strokeWidth={1.6} style={drawDelay(1)} />
      <path d="M48 116 H172" pathLength={1} strokeWidth={1} style={drawDelay(2)} />
      <path d="M58 108 A52 44 0 0 1 162 108" pathLength={1} style={drawDelay(3)} />
      <circle cx={110} cy={58} r={6} pathLength={1} strokeWidth={1.5} style={drawDelay(4)} />
      <path d="M92 48 C88 40 96 34 92 26" pathLength={1} strokeWidth={1.2} style={drawDelay(5)} />
      <path d="M128 48 C132 40 124 34 128 26" pathLength={1} strokeWidth={1.2} style={drawDelay(5)} />
      <path d="M26 66 V80 M20 66 V80 M32 66 V80 M26 80 V114" pathLength={1} strokeWidth={1.3} style={drawDelay(6)} />
      <path d="M194 66 C190 80 190 96 194 114" pathLength={1} strokeWidth={1.3} style={drawDelay(6)} />
      <path d="M58 108 A52 44 0 0 1 162 108 Z" {...fade('#DAD3C6', 0.28, 5)} />
    </PlateSvg>
  );
}

/* PLATE 05 — Commercial & Brand Management: the house pennant. */
export function PlateBrand({ className }: PlateProps) {
  return (
    <PlateSvg className={className} label="Drafting plate: a swallow-tail pennant on a pole, carrying a ringed mark">
      <path d="M18 126 H202" pathLength={1} strokeWidth={1.4} style={drawDelay(0)} />
      <path d="M78 126 V26" pathLength={1} strokeWidth={1.8} style={drawDelay(1)} />
      <circle cx={78} cy={22} r={4} pathLength={1} strokeWidth={1.4} style={drawDelay(2)} />
      <path d="M78 34 H142 L124 50 L142 66 H78" pathLength={1} strokeWidth={1.6} style={drawDelay(3)} />
      <circle cx={100} cy={50} r={9} pathLength={1} strokeWidth={1.2} style={drawDelay(4)} />
      <path d="M96 46 H104 M100 46 V56" pathLength={1} strokeWidth={1.2} style={drawDelay(5)} />
      <path d="M60 126 H96 M66 132 H90" pathLength={1} strokeWidth={1.2} style={drawDelay(6)} />
      <path d="M78 34 H142 L124 50 L142 66 H78 Z" {...fade('#CBA655', 0.35, 5)} />
      <path d="M120 120 H176 M120 116 V120 M176 116 V120" pathLength={1} strokeWidth={1} style={drawDelay(7)} />
    </PlateSvg>
  );
}

/* PLATE 06 — Technology & Intelligence: the signal mast. */
export function PlateTech({ className }: PlateProps) {
  return (
    <PlateSvg className={className} label="Drafting plate: a signal mast with radiating arcs and circuit traces to two nodes">
      <path d="M18 126 H202" pathLength={1} strokeWidth={1.4} style={drawDelay(0)} />
      <path d="M110 126 V46" pathLength={1} strokeWidth={1.8} style={drawDelay(1)} />
      <path d="M100 58 A14 14 0 0 1 120 58" pathLength={1} strokeWidth={1.2} style={drawDelay(2)} />
      <path d="M92 50 A24 24 0 0 1 128 50" pathLength={1} strokeWidth={1.2} style={drawDelay(3)} />
      <path d="M84 42 A34 34 0 0 1 136 42" pathLength={1} strokeWidth={1.2} style={drawDelay(4)} />
      <circle cx={110} cy={44} r={3.2} pathLength={1} strokeWidth={1.4} style={drawDelay(5)} />
      <path d="M110 126 H62 V108 M110 126 H158 V108" pathLength={1} strokeWidth={1.3} style={drawDelay(6)} />
      <circle cx={62} cy={102} r={5} pathLength={1} strokeWidth={1.4} style={drawDelay(7)} />
      <circle cx={158} cy={102} r={5} pathLength={1} strokeWidth={1.4} style={drawDelay(7)} />
      <path d="M106 90 H114 M106 104 H114" pathLength={1} strokeWidth={1.1} style={drawDelay(8)} />
      <circle cx={62} cy={102} r={5} {...fade('#CBA655', 0.55, 9)} />
      <circle cx={158} cy={102} r={5} {...fade('#CBA655', 0.55, 9)} />
      <circle cx={110} cy={44} r={3.2} {...fade('#CBA655', 0.6, 7)} />
    </PlateSvg>
  );
}
