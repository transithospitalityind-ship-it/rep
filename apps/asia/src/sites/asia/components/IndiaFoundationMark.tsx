/**
 * The honest mark for the "India: the confirmed operating foundation"
 * section — a quiet abstract meridian arc with a single gold marker.
 * Deliberately NOT a network map: no geography, no graticule labels,
 * no second node. Server-rendered inline SVG with a proper title/desc.
 */
export default function IndiaFoundationMark() {
  return (
    <figure className="asia-india__mark">
      <svg
        className="asia-mark"
        viewBox="0 0 560 320"
        role="img"
        aria-labelledby="asia-mark-title asia-mark-desc"
      >
        <title id="asia-mark-title">Confirmed operating foundation — India</title>
        <desc id="asia-mark-desc">
          An abstract meridian arc over a quiet baseline; a single gold marker rests on the arc,
          marking India — the one confirmed operating foundation of TRANSIT.
        </desc>

        <defs>
          <radialGradient id="asia-mark-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#c9a96a" stopOpacity="0.45" />
            <stop offset="1" stopColor="#c9a96a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="asia-mark-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22201b" stopOpacity="0.04" />
            <stop offset="0.5" stopColor="#22201b" stopOpacity="0.4" />
            <stop offset="1" stopColor="#22201b" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* the meridian arc and its quiet inner parallels — abstract, no geography */}
        <path d="M 40 300 Q 280 40 520 300" fill="none" stroke="url(#asia-mark-arc)" strokeWidth="1.5" />
        <path d="M 96 300 Q 280 96 464 300" fill="none" stroke="#22201b" strokeOpacity="0.08" strokeWidth="1" />
        <path d="M 152 300 Q 280 152 408 300" fill="none" stroke="#22201b" strokeOpacity="0.08" strokeWidth="1" />

        {/* the baseline */}
        <line x1="40" y1="300" x2="520" y2="300" stroke="#22201b" strokeOpacity="0.14" strokeWidth="1" />

        {/* the single gold marker — on the arc */}
        <circle cx="338" cy="177" r="30" fill="url(#asia-mark-halo)" />
        <circle cx="338" cy="177" r="10" fill="none" stroke="#8c7442" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="338" cy="177" r="4.6" fill="#8c7442" />
      </svg>
      <figcaption className="asia-mark__caption">Confirmed operating foundation — India</figcaption>
      <p className="asia-mark__sub">Operating headquarters — Bengaluru, est. 2024</p>
    </figure>
  );
}
