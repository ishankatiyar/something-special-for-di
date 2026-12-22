/** A soft, flowering Kadamba tree — the tree of Vrindavan where Kanha played. */
export function KadambaTree({ className }: { className?: string }) {
  // Canopy clusters [cx, cy, r, opacity]
  const canopy: [number, number, number, number][] = [
    [200, 92, 78, 0.55],
    [128, 120, 62, 0.5],
    [272, 120, 64, 0.5],
    [86, 160, 46, 0.45],
    [316, 164, 48, 0.45],
    [160, 66, 50, 0.4],
    [244, 62, 52, 0.4],
    [200, 150, 70, 0.35],
  ];
  // Kadamba flowers: round golden blossoms
  const flowers: [number, number, number][] = [
    [150, 70, 6], [236, 52, 5], [282, 98, 6.5], [112, 118, 5.5], [204, 104, 6],
    [330, 150, 5], [78, 156, 5], [250, 150, 6], [168, 150, 5.5], [214, 40, 4.5],
    [124, 84, 4.5], [298, 186, 4.5], [100, 184, 4.5], [186, 186, 4.5], [262, 82, 4],
  ];

  return (
    <svg viewBox="0 0 400 360" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="kadamba-flower" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#F4DFA8" />
          <stop offset="70%" stopColor="#D9B46A" />
          <stop offset="100%" stopColor="#C5A46D" />
        </radialGradient>
      </defs>

      {/* ground */}
      <ellipse cx="200" cy="346" rx="170" ry="10" fill="#A8B5A2" opacity="0.35" />

      {/* trunk & branches */}
      <g fill="none" stroke="#8A7462" strokeLinecap="round" opacity="0.85">
        <path d="M200 348 C 196 300, 204 250, 198 196" strokeWidth="14" />
        <path d="M199 246 C 170 224, 140 206, 112 170" strokeWidth="6" />
        <path d="M201 232 C 232 214, 262 196, 298 168" strokeWidth="6" />
        <path d="M199 200 C 190 170, 176 140, 160 110" strokeWidth="5" />
        <path d="M200 204 C 214 168, 230 140, 246 108" strokeWidth="5" />
        <path d="M150 196 C 130 192, 108 196, 88 200" strokeWidth="3" />
        <path d="M262 196 C 282 192, 302 196, 322 202" strokeWidth="3" />
      </g>

      {/* canopy */}
      <g>
        {canopy.map(([cx, cy, r, o], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#A8B5A2" : "#94A68E"} opacity={o * 0.75} />
        ))}
      </g>

      {/* blossoms */}
      <g>
        {flowers.map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="url(#kadamba-flower)" />
            <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.25} fill="#FFF6DD" opacity="0.7" />
          </g>
        ))}
      </g>
    </svg>
  );
}
