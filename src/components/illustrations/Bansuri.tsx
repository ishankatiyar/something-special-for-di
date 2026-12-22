/** Kanha's bansuri with a small tassel. */
export function Bansuri({ className }: { className?: string }) {
  const holes = [118, 132, 146, 160, 174, 188];
  return (
    <svg viewBox="0 0 240 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bansuri-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#E3C98F" />
          <stop offset="55%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#9F7F48" />
        </linearGradient>
      </defs>
      <rect x="10" y="12" width="220" height="10" rx="5" fill="url(#bansuri-body)" />
      {/* bindings */}
      {[26, 44, 210].map((x) => (
        <rect key={x} x={x} y="11.5" width="4" height="11" rx="1" fill="#B9707C" opacity="0.85" />
      ))}
      <ellipse cx="64" cy="17" rx="3" ry="2.2" fill="#59463B" opacity="0.8" />
      {holes.map((x) => (
        <circle key={x} cx={x} cy="17" r="2" fill="#59463B" opacity="0.75" />
      ))}
      {/* tassel */}
      <path d="M28 22 C 26 28, 22 32, 20 38" stroke="#E8B4BC" strokeWidth="1.4" fill="none" />
      <path d="M30 22 C 30 28, 28 33, 27 39" stroke="#E8B4BC" strokeWidth="1.4" fill="none" />
      <circle cx="29" cy="24" r="2.4" fill="#C5A46D" />
    </svg>
  );
}
