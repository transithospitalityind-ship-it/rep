/**
 * The dawn that opens the hero — layered horizon arcs (warm ivory to pale
 * gold to haze), the horizon line itself, and one small gold marker resting
 * on the light. Decorative only: aria-hidden, no text, no geography.
 * Server-rendered inline SVG; the marker's quiet breathe is CSS and is
 * disabled under prefers-reduced-motion.
 */
export default function DawnHorizon() {
  return (
    <div className="asia-hero__dawn">
      <svg
        className="asia-dawn"
        viewBox="0 0 1200 300"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="asia-dawn-band-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf7ec" />
            <stop offset="1" stopColor="#f3e9d2" />
          </linearGradient>
          <linearGradient id="asia-dawn-band-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3e9d2" />
            <stop offset="1" stopColor="#e9d9b3" />
          </linearGradient>
          <linearGradient id="asia-dawn-band-c" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9d9b3" stopOpacity="0.9" />
            <stop offset="1" stopColor="#e0cca0" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="asia-dawn-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c9a96a" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c9a96a" stopOpacity="0.95" />
            <stop offset="1" stopColor="#c9a96a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* layered dawn bands rising toward the light */}
        <path d="M 0 216 Q 600 150 1200 216 L 1200 300 L 0 300 Z" fill="url(#asia-dawn-band-a)" opacity="0.5" />
        <path d="M 0 242 Q 600 180 1200 242 L 1200 300 L 0 300 Z" fill="url(#asia-dawn-band-b)" opacity="0.55" />
        <path d="M 0 268 Q 600 212 1200 268 L 1200 300 L 0 300 Z" fill="url(#asia-dawn-band-c)" opacity="0.6" />

        {/* the horizon itself */}
        <path d="M 0 288 Q 600 244 1200 288" fill="none" stroke="url(#asia-dawn-line)" strokeWidth="1.4" />

        {/* one small gold marker resting on the light */}
        <circle className="asia-dawn__sun" cx="600" cy="252" r="10" fill="#c9a96a" opacity="0.3" />
        <circle cx="600" cy="252" r="4.4" fill="#8c7442" opacity="0.85" />
      </svg>
    </div>
  );
}
