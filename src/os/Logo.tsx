/**
 * The Trosmos mark — three nested orbits around a core, drawn in currentColor
 * with the accent as the ring highlight. One SVG, no image asset.
 */
export function TrosmosMark({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ color: "var(--accent)" }}
    >
      <circle cx="12" cy="12" r="2.4" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="4" stroke="currentColor" strokeWidth="1.1" opacity="0.9" transform="rotate(-28 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4" stroke="currentColor" strokeWidth="1.1" opacity="0.55" transform="rotate(32 12 12)" />
      <circle cx="12" cy="12" r="10.6" stroke="currentColor" strokeWidth="0.8" opacity="0.28" />
    </svg>
  );
}
