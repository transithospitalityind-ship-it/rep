import { drawDelay } from './draw';

/**
 * THE ELEVATION — the hero drawing of THE HOUSE OF TRANSIT.
 *
 * An original drafting-style elevation: a central pediment and columned
 * portico with an arched, fanlit doorway, flanked by two symmetric
 * wings. Strokes carry pathLength=1 and draw themselves in when the
 * hero enters view (via the Reveal wrapper); the stone and champagne
 * fills settle in afterwards (.house-fade). Hovering the drawing lets
 * the house "light up": the fanlight and window panes raise their fill.
 *
 * Purely decorative (the page's meaning lives in its text); exposed as
 * one labelled img role for assistive tech.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const fade = (fill: string, opacity: number, d: number, className = 'house-fade') => ({
  fill,
  fillOpacity: opacity,
  stroke: 'none',
  className,
  style: drawDelay(d),
});

/* Window sub-assembly: outer frame, transom, mullion, sill. */
function windowPath(x1: number, c: number) {
  const x2 = x1 + 64;
  return [
    `M${x1} 286 H${x2} V386 H${x1} Z`,
    `M${x1} 336 H${x2}`,
    `M${c} 286 V386`,
    `M${x1 - 7} 391 H${x2 + 7}`,
  ].join(' ');
}

/* Window pane fill: outer rectangle only. */
function windowFill(x1: number) {
  const x2 = x1 + 64;
  return `M${x1} 286 H${x2} V386 H${x1} Z`;
}

/* Column sub-assembly: abacus, capital, shafts, base, plinth block. */
function columnPath(c: number) {
  return [
    `M${c - 17} 258 H${c + 17}`,
    `M${c - 15} 264 H${c + 15}`,
    `M${c - 13} 264 V394`,
    `M${c + 13} 264 V394`,
    `M${c - 15} 394 H${c + 15}`,
    `M${c - 17} 400 H${c + 17}`,
  ].join(' ');
}

/* Tall central window flanking the doorway. */
function tallWindowPath(x1: number, c: number) {
  const x2 = x1 + 68;
  return [
    `M${x1} 270 H${x2} V380 H${x1} Z`,
    `M${x1} 325 H${x2}`,
    `M${c} 270 V380`,
    `M${x1 - 7} 385 H${x2 + 7}`,
  ].join(' ');
}

function tallWindowFill(x1: number) {
  const x2 = x1 + 68;
  return `M${x1} 270 H${x2} V380 H${x1} Z`;
}

export default function Facade() {
  return (
    <svg
      className="house-facade"
      viewBox="0 0 1200 470"
      fill="none"
      role="img"
      aria-label="Architectural elevation of the House of Transit: a central pediment and columned portico with an arched fanlit doorway, flanked by two symmetric wings"
    >
      {/* ---- fills (settle in after the drawing) ---- */}
      <path d="M140 252 H420 V408 H140 Z" {...fade('#DAD3C6', 0.22, 2)} />
      <path d="M780 252 H1060 V408 H780 Z" {...fade('#DAD3C6', 0.22, 2)} />
      <path d="M420 236 H780 V408 H420 Z" {...fade('#FCFBF8', 0.55, 5)} />
      <path
        d={[windowFill(164), windowFill(248), windowFill(332)].join(' ')}
        {...fade('#DAD3C6', 0.2, 3, 'house-fade house-panes')}
      />
      <path
        d={[windowFill(804), windowFill(888), windowFill(972)].join(' ')}
        {...fade('#DAD3C6', 0.2, 4, 'house-fade house-panes')}
      />
      <path {...fade('#DAD3C6', 0.2, 12, 'house-fade house-panes')} d={tallWindowFill(452)} />
      <path {...fade('#DAD3C6', 0.2, 12, 'house-fade house-panes')} d={tallWindowFill(680)} />
      <path d="M118 408 H1082 V420 H118 Z" {...fade('#DAD3C6', 0.35, 1)} />
      <path d="M452 221 L600 138 L748 221 Z" {...fade('#DAD3C6', 0.42, 6)} />
      <path d="M467 264 H493 V394 H467 Z" {...fade('#FCFBF8', 0.6, 8)} />
      <path d="M547 264 H573 V394 H547 Z" {...fade('#FCFBF8', 0.6, 9)} />
      <path d="M627 264 H653 V394 H627 Z" {...fade('#FCFBF8', 0.6, 10)} />
      <path d="M707 264 H733 V394 H707 Z" {...fade('#FCFBF8', 0.6, 11)} />
      <path d="M560 336 H640 V408 H560 Z" {...fade('#242A27', 0.1, 13)} />
      <path d="M560 336 A40 40 0 0 1 640 336 Z" {...fade('#CBA655', 0.5, 14, 'house-fade house-fanlight')} />

      {/* ---- strokes ---- */}
      <g {...stroke} strokeWidth={2}>
        {/* ground & plinth */}
        <path d="M40 432 H1160" pathLength={1} style={drawDelay(0)} />
        <path d="M120 428 V436 M300 428 V436 M600 428 V436 M900 428 V436 M1080 428 V436" pathLength={1} strokeWidth={1.2} style={drawDelay(0)} />
        <path d="M100 420 H1100 M118 408 H1082" pathLength={1} strokeWidth={1.6} style={drawDelay(1)} />

        {/* wings: cornice, parapet, walls */}
        <path d="M140 252 H420 M140 244 H420 M140 244 V408" pathLength={1} strokeWidth={1.8} style={drawDelay(2)} />
        <path d="M780 252 H1060 M780 244 H1060 M1060 244 V408" pathLength={1} strokeWidth={1.8} style={drawDelay(2)} />

        {/* wing windows */}
        <path
          d={[windowPath(164, 196), windowPath(248, 280), windowPath(332, 364)].join(' ')}
          pathLength={1}
          strokeWidth={1.3}
          style={drawDelay(3)}
        />
        <path
          d={[windowPath(804, 836), windowPath(888, 920), windowPath(972, 1004)].join(' ')}
          pathLength={1}
          strokeWidth={1.3}
          style={drawDelay(4)}
        />

        {/* central block: entablature and walls */}
        <path d="M414 226 H786 M420 236 H780 M420 236 V408 M780 236 V408" pathLength={1} style={drawDelay(5)} />

        {/* pediment, tympanum, finial */}
        <path d="M430 226 L600 118 L770 226" pathLength={1} style={drawDelay(6)} />
        <path d="M452 221 L600 138 L748 221 Z" pathLength={1} strokeWidth={1.3} style={drawDelay(6)} />
        <path d="M600 118 V102 M595 96 A5 5 0 1 1 605 96 A5 5 0 1 1 595 96" pathLength={1} strokeWidth={1.4} style={drawDelay(7)} />

        {/* columns */}
        <path d={columnPath(480)} pathLength={1} strokeWidth={1.6} style={drawDelay(8)} />
        <path d={columnPath(560)} pathLength={1} strokeWidth={1.6} style={drawDelay(9)} />
        <path d={columnPath(640)} pathLength={1} strokeWidth={1.6} style={drawDelay(10)} />
        <path d={columnPath(720)} pathLength={1} strokeWidth={1.6} style={drawDelay(11)} />

        {/* central flanking windows */}
        <path d={tallWindowPath(452, 486)} pathLength={1} strokeWidth={1.3} style={drawDelay(12)} />
        <path d={tallWindowPath(680, 714)} pathLength={1} strokeWidth={1.3} style={drawDelay(12)} />

        {/* doorway: jambs, head, leaves, handle */}
        <path d="M560 336 V408 M640 336 V408 M560 336 H640 M580 408 V336 M620 408 V336" pathLength={1} strokeWidth={1.6} style={drawDelay(13)} />
        <path d="M612 374 A2.5 2.5 0 1 1 612.01 374" pathLength={1} strokeWidth={1.6} style={drawDelay(13)} />

        {/* fanlight: rim and spokes */}
        <path d="M560 336 A40 40 0 0 1 640 336" pathLength={1} style={drawDelay(14)} />
        <path d="M600 336 V296 M600 336 L577 308 M600 336 L623 308" pathLength={1} strokeWidth={1.2} style={drawDelay(14)} />

        {/* dimension line */}
        <path d="M140 452 H1060 M140 446 V458 M1060 446 V458 M420 448 V456 M600 448 V456 M780 448 V456" pathLength={1} strokeWidth={1} style={drawDelay(15)} />
      </g>
    </svg>
  );
}
