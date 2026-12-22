/**
 * A quiet Vrindavan landscape: Yamuna, kunj bushes, a distant temple and
 * Kadamba trees. Used behind the hero.
 */
export function VrindavanScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 300" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="yamuna" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#A8C2BC" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#326B68" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* distant hills / kunj line */}
      <path
        d="M0 190 C 80 170, 140 178, 200 172 C 280 164, 330 182, 400 176 C 480 168, 540 160, 610 172 C 680 182, 740 170, 800 176 L800 300 L0 300 Z"
        fill="#DFE5DC"
      />

      {/* distant temple shikhara */}
      <g transform="translate(560 120)" fill="#C9D2C4">
        <path d="M0 60 L0 34 C 6 22, 10 12, 14 0 C 18 12, 22 22, 28 34 L28 60 Z" />
        <rect x="-14" y="42" width="56" height="18" />
        <path d="M14 0 L14 -10" stroke="#C9D2C4" strokeWidth="1.5" />
        <path d="M14 -10 L22 -7 L14 -4 Z" fill="#E8B4BC" />
      </g>

      {/* left kadamba tree */}
      <g transform="translate(96 96) scale(0.9)">
        <path d="M30 110 C 28 80, 34 60, 30 40" stroke="#9C8A7A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="30" cy="34" r="40" fill="#B7C3B1" />
        <circle cx="2" cy="52" r="26" fill="#A8B5A2" />
        <circle cx="60" cy="50" r="28" fill="#A8B5A2" />
        {[[10, 26], [42, 18], [58, 44], [20, 54], [36, 40], [-4, 46]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.6" fill="#D9B46A" />
        ))}
      </g>

      {/* right small tree */}
      <g transform="translate(690 110)">
        <path d="M20 84 C 19 62, 22 46, 20 30" stroke="#9C8A7A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="20" cy="26" r="28" fill="#B7C3B1" />
        <circle cx="40" cy="40" r="18" fill="#A8B5A2" />
        {[[8, 18], [30, 14], [38, 36], [14, 36]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#D9B46A" />
        ))}
      </g>

      {/* kunj bushes with tiny flowers */}
      <g>
        <ellipse cx="60" cy="208" rx="70" ry="26" fill="#A8B5A2" opacity="0.85" />
        <ellipse cx="210" cy="212" rx="58" ry="20" fill="#B7C3B1" />
        <ellipse cx="620" cy="210" rx="64" ry="22" fill="#B7C3B1" />
        <ellipse cx="760" cy="206" rx="70" ry="28" fill="#A8B5A2" opacity="0.85" />
        {[[40, 196], [80, 200], [196, 204], [226, 206], [610, 200], [640, 206], [740, 196], [780, 200]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill={i % 2 ? "#E8B4BC" : "#F5DDE0"} />
        ))}
      </g>

      {/* Yamuna */}
      <path d="M0 226 C 140 216, 260 234, 400 226 C 540 218, 660 232, 800 224 L800 300 L0 300 Z" fill="url(#yamuna)" />
      <g stroke="#FAF7F0" strokeWidth="1.2" fill="none" opacity="0.7" strokeLinecap="round">
        <path d="M60 248 q 20 -5 40 0 t 40 0" />
        <path d="M300 262 q 20 -5 40 0 t 40 0" />
        <path d="M560 250 q 20 -5 40 0 t 40 0" />
        <path d="M680 274 q 16 -4 32 0 t 32 0" />
        <path d="M160 280 q 16 -4 32 0 t 32 0" />
      </g>

      {/* floating lotuses */}
      {[[250, 252], [470, 270], [640, 260]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="3" rx="16" ry="3.5" fill="#A8B5A2" opacity="0.8" />
          <path d="M0 2 C -6 -2, -5 -10, 0 -13 C 5 -10, 6 -2, 0 2 Z" fill="#F5DDE0" />
          <path d="M0 2 C -10 0, -12 -6, -9 -9 C -5 -6, -2 -2, 0 2 Z" fill="#E8B4BC" />
          <path d="M0 2 C 10 0, 12 -6, 9 -9 C 5 -6, 2 -2, 0 2 Z" fill="#E8B4BC" />
        </g>
      ))}
    </svg>
  );
}
