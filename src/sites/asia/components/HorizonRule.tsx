/**
 * The horizon motif — one thin, full-width hairline whose centre warms to
 * gold. Rendered server-side; `warm` adds the single on-load warming
 * animation (guarded by prefers-reduced-motion in site.css).
 */
export default function HorizonRule({ warm = false }: { warm?: boolean }) {
  return <div className={warm ? 'asia-horizon asia-horizon--warm' : 'asia-horizon'} aria-hidden="true" />;
}
