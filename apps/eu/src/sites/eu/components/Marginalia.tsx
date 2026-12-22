/**
 * EuMarginalia — the left marginalia rail, a signature of the European site.
 * A 1px vertical hairline with rotated chapter labels set in the margin.
 * Hidden under 960px; decorative, so hidden from assistive technology.
 */
export function EuMarginalia({ label }: { label: string }) {
  const parts = label.split(' — ');
  const lead = parts[0];
  const rest = parts.length > 1 ? parts.slice(1).join(' — ') : null;

  return (
    <div className="eu-rail" aria-hidden="true">
      <p className="eu-rail__label">
        <span className="eu-rail__line eu-rail__line--lead">{lead}</span>
        {rest && <span className="eu-rail__line">{rest}</span>}
      </p>
    </div>
  );
}

export default EuMarginalia;
