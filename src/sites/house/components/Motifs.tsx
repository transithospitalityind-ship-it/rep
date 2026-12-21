import type { ReactNode } from 'react';
import { drawDelay } from './draw';

/**
 * The six room motifs — original line-art identity marks, one per domain.
 * Every motif is drawn in currentColor (the surrounding component's CSS
 * colour) so accent, hover and focus states are driven purely by CSS.
 * Fill shapes carry .house-motif__fill: hidden at rest in JS-enhanced
 * contexts, they settle in after the strokes draw and lift again on
 * hover — the outlining-then-filling effect of the house.
 *
 * Each motif is decorative (aria-hidden); identity is always carried by
 * the room's name, label and description — never by colour or motif alone.
 */

type MotifProps = { className?: string };

const base = (className?: string) =>
  `house-motif${className ? ` ${className}` : ''}`;

function Svg({
  className,
  label,
  children,
}: MotifProps & { label: string; children: ReactNode }) {
  return (
    <svg
      className={base(className)}
      viewBox="0 0 96 96"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

const fade = (fill: string, opacity: number, d: number) =>
  ({
    fill,
    fillOpacity: opacity,
    stroke: 'none',
    className: 'house-motif__fill',
    style: drawDelay(d),
  }) as const;

/** DESTINATION 01 — transithospitality.com — the arched entry with fanlight. */
export function MotifCom({ className }: MotifProps) {
  return (
    <Svg className={className} label="Motif of the global house: an arched entry beneath a fanlight">
      <path d="M14 82 H82" />
      <path d="M28 82 V50" />
      <path d="M68 82 V50" />
      <path d="M28 50 A20 20 0 0 1 68 50" />
      <path d="M36 82 V50 A12 12 0 0 1 60 50 V82" strokeWidth={1.4} />
      <path d="M48 50 V30" strokeWidth={1.2} />
      <path d="M48 50 L34.5 39.5" strokeWidth={1.2} />
      <path d="M48 50 L61.5 39.5" strokeWidth={1.2} />
      <path d="M58 66 H62" strokeWidth={1.6} />
      <path d="M28 50 A20 20 0 0 1 68 50 Z" {...fade('var(--house-gold)', 0.4, 3)} />
    </Svg>
  );
}

/** DESTINATION 02 — transithospitality.services — the spirit level. */
export function MotifServices({ className }: MotifProps) {
  return (
    <Svg className={className} label="Motif of the operating standard: a spirit level">
      <path d="M18 36 H78 A6 6 0 0 1 84 42 V54 A6 6 0 0 1 78 60 H18 A6 6 0 0 1 12 54 V42 A6 6 0 0 1 18 36 Z" />
      <circle cx={48} cy={48} r={10} strokeWidth={1.6} />
      <path d="M36 48 H33" strokeWidth={1.6} />
      <path d="M60 48 H63" strokeWidth={1.6} />
      <circle cx={48} cy={45} r={4} strokeWidth={1.4} />
      <circle cx={48} cy={45} r={4} {...fade('var(--house-gold)', 0.55, 3)} />
      <path d="M12 70 H84" strokeWidth={1} strokeDasharray="1 6" strokeLinecap="round" />
    </Svg>
  );
}

/** DESTINATION 03 — transithospitality.in — the ogee arch. */
export function MotifIn({ className }: MotifProps) {
  return (
    <Svg className={className} label="Motif of the regional house: an ogee arch">
      <path d="M14 82 H82" />
      <path d="M30 82 V52" />
      <path d="M66 82 V52" />
      <path d="M30 52 C30 36 42 41 48 28 C54 41 66 36 66 52" />
      <path d="M36 82 V54 C36 42 44 45 48 36 C52 45 60 42 60 54 V82" strokeWidth={1.3} />
      <circle cx={48} cy={23} r={2.6} strokeWidth={1.6} />
      <path d="M30 52 C30 36 42 41 48 28 C54 41 66 36 66 52 L66 82 L30 82 Z" {...fade('var(--house-gold)', 0.16, 3)} />
    </Svg>
  );
}

/** DESTINATION 04 — transithospitality.asia — the rising horizon. */
export function MotifAsia({ className }: MotifProps) {
  return (
    <Svg className={className} label="Motif of the horizon: a sun rising over the sea line">
      <path d="M12 52 H84" />
      <path d="M34 52 A16 16 0 0 1 66 52" />
      <path d="M34 52 A16 16 0 0 1 66 52 Z" {...fade('var(--house-gold)', 0.4, 3)} />
      <path d="M18 62 Q33 57 48 62 Q63 67 78 62" strokeWidth={1.5} />
      <path d="M26 72 Q40 68 54 72 Q66 75 74 72" strokeWidth={1.2} />
      <path d="M48 22 V30" strokeWidth={1.2} />
    </Svg>
  );
}

/** DESTINATION 05 — transithospitality.eu — the portico. */
export function MotifEu({ className }: MotifProps) {
  return (
    <Svg className={className} label="Motif of the European perspective: a portico of three columns">
      <path d="M24 40 L48 24 L72 40" />
      <path d="M22 40 H74" />
      <path d="M24 46 H72" strokeWidth={1.3} />
      <path d="M28 50 H40 M32 50 V76 M36 50 V76 M28 80 H40" strokeWidth={1.5} />
      <path d="M56 50 H68 M60 50 V76 M64 50 V76 M56 80 H68" strokeWidth={1.5} />
      <path d="M42 50 H54 M44 50 V76 M52 50 V76 M42 80 H54" strokeWidth={1.5} />
      <path d="M14 84 H82" />
      <path d="M24 40 L48 24 L72 40 Z" {...fade('var(--house-gold)', 0.18, 3)} />
    </Svg>
  );
}

/** DESTINATION 06 — transithospitality.co.in — the seal. */
export function MotifCoin({ className }: MotifProps) {
  return (
    <Svg className={className} label="Motif of the official identity: a seal with eight marks and a keyhole">
      <circle cx={48} cy={50} r={32} />
      <circle cx={48} cy={50} r={22} strokeWidth={1.4} />
      <path
        d="M48 18 V28 M70.6 27.4 L63.6 34.4 M80 50 H70 M70.6 72.6 L63.6 65.6 M48 82 V72 M25.4 72.6 L32.4 65.6 M16 50 H26 M25.4 27.4 L32.4 34.4"
        strokeWidth={1.5}
      />
      <circle cx={48} cy={44} r={7} strokeWidth={1.8} />
      <path d="M44.5 49.5 L42 64 H54 L51.5 49.5" strokeWidth={1.8} />
      <circle cx={48} cy={44} r={7} {...fade('var(--house-gold)', 0.45, 3)} />
    </Svg>
  );
}

/** Wing caption names for the motifs. */
export const MOTIF_CAPTIONS: Record<string, string> = {
  com: 'The Threshold',
  services: 'The Level',
  in: 'The Ogee Arch',
  asia: 'The Horizon',
  eu: 'The Portico',
  coin: 'The Seal',
};
